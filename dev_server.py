"""Запуск сайта на своём компьютере:  python3 dev_server.py  →  http://localhost:8080

Если заданы TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID (переменные окружения или файл .env рядом),
заявки уйдут в Telegram. Если нет — заявка просто покажется в окне терминала.
"""
import json, os, time, urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PORT = int(os.environ.get("PORT", "8080"))

env_file = ROOT / ".env"
if env_file.exists():
    for line in env_file.read_text(encoding="utf-8").splitlines():
        if "=" in line and not line.strip().startswith("#"):
            k, v = line.split("=", 1)
            os.environ.setdefault(k.strip(), v.strip())

last_by_ip = {}


def clean(v, n=100):
    return str(v or "").replace("<", "").replace(">", "").strip()[:n]


def build_message(b):
    return "\n".join([
        "Новая заявка с сайта Leadex", "",
        f"Имя: {clean(b.get('name'))}",
        f"Контакт: {clean(b.get('contact'))}",
        f"Бизнес: {clean(b.get('business'))}",
        f"Что нужно: {clean(b.get('need'))}",
        f"Когда: {clean(b.get('when'))}",
        f"Пакет: {clean(b.get('pack'), 20)}",
        f"Язык сайта: {clean(b.get('lang'), 5).upper()}",
        f"Страница: {clean(b.get('page'), 200)}",
    ])


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=str(ROOT), **kw)

    def send_json(self, status, body):
        data = json.dumps(body).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        p = self.path.split("?")[0]
        if p.startswith("/.") or p.endswith(".py") or p.startswith("/netlify"):
            self.send_error(404)
            return
        super().do_GET()

    def do_POST(self):
        if self.path != "/api/lead":
            self.send_error(404)
            return
        try:
            n = min(int(self.headers.get("Content-Length", 0)), 10000)
            b = json.loads(self.rfile.read(n) or b"{}")
        except Exception:
            return self.send_json(400, {"ok": False})
        if b.get("website"):
            return self.send_json(200, {"ok": True})
        if not clean(b.get("name")) or len(clean(b.get("contact"))) < 4:
            return self.send_json(400, {"ok": False, "error": "bad_input"})
        ip = self.client_address[0]
        if time.time() - last_by_ip.get(ip, 0) < 60:
            return self.send_json(429, {"ok": False, "error": "too_often"})

        token, chat = os.environ.get("TELEGRAM_BOT_TOKEN"), os.environ.get("TELEGRAM_CHAT_ID")
        text = build_message(b)
        if not token or not chat:
            print("\n--- Заявка (Telegram не настроен) ---\n" + text + "\n", flush=True)
        else:
            req = urllib.request.Request(
                f"https://api.telegram.org/bot{token}/sendMessage",
                data=json.dumps({"chat_id": chat, "text": text}).encode(),
                headers={"Content-Type": "application/json"},
            )
            try:
                urllib.request.urlopen(req, timeout=10)
            except Exception as e:
                print("Ошибка Telegram:", e, flush=True)
                return self.send_json(502, {"ok": False, "error": "telegram"})
        last_by_ip[ip] = time.time()
        self.send_json(200, {"ok": True})


if __name__ == "__main__":
    print(f"Сайт открыт: http://localhost:{PORT}", flush=True)
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
