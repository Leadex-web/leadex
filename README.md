# Сайт Leadex

## Как открыть сайт на компьютере
В Терминале выполните:

```bash
cd ~/BOT/leadex-site && python3 dev_server.py
```

Потом откройте в браузере http://localhost:8080

## Как сделать, чтобы заявки приходили в Telegram
1. Создайте файл `.env` в папке `leadex-site` и напишите в нём две строки:
   ```
   TELEGRAM_BOT_TOKEN=токен_вашего_бота
   TELEGRAM_CHAT_ID=ваш_chat_id
   ```
2. Токен даёт @BotFather. Свой chat_id можно узнать у бота @userinfobot. Сначала напишите своему боту /start, иначе он не сможет вам писать.
3. Пока токена нет, заявки показываются в окне Терминала.

## Что где менять
- Все тексты на русском, узбекском и английском лежат в `i18n.js`.
- Ссылки на Telegram, Instagram, WhatsApp и телефон тоже в `i18n.js`, в самом верху.
- Работы для портфолио лежат в `works.js`. Картинки кладите в папку `img/`.
- Варианты анимаций: файл `v2.js`, строки 2–4 (`BONUS_ANIMATION`, `REVEAL_ANIMATION` и `HERO_BG` — фон первого экрана, рисует `neuro.js`).

## Как выложить сайт в интернет (Netlify)
1. Зайдите на netlify.com и перетащите туда папку `leadex-site`.
2. Откройте Site settings → Environment variables. Добавьте туда `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID`.
3. Нажмите Deploy ещё раз. Готово, заявки будут приходить в Telegram.

Токен храните только в `.env` и в настройках Netlify. В файлы сайта его вставлять нельзя.
