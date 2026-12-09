# Переводит картинки из папки img/ в WebP: сайт грузится быстрее, особенно с телефона.
# Запуск из папки сайта: python3 tools/webp.py   (один раз нужно: pip3 install pillow)
# Для каждого img/имя.jpg (или .png) появится img/имя.webp и уменьшенная вдвое копия img/имя-sm.webp для телефонов.
# Логотипы (имя содержит «logo») сжимаются до 240 px по ширине, без уменьшенной копии.
# Исходные .jpg/.png после проверки можно удалить, в works.js пропишите пути к .webp.
import glob, os
from PIL import Image

os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
for f in sorted(glob.glob('img/*.jpg') + glob.glob('img/*.jpeg') + glob.glob('img/*.png')):
    base = os.path.splitext(f)[0]
    im = Image.open(f)
    if 'logo' in os.path.basename(base):
        if im.width > 240:
            im = im.resize((240, round(im.height * 240 / im.width)), Image.LANCZOS)
        im.save(base + '.webp', 'WEBP', quality=88, method=6)
    else:
        im = im.convert('RGB')
        im.save(base + '.webp', 'WEBP', quality=80, method=6)
        im.resize((im.width // 2, im.height // 2), Image.LANCZOS).save(base + '-sm.webp', 'WEBP', quality=80, method=6)
    print('готово:', base + '.webp')
