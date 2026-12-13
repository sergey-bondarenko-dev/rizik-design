# Скриншоты презентации

Сначала запустите dev-сервер проекта на `http://127.0.0.1:4321/`. Команда `npm run screenshots` запускает отдельный headless Chrome и пересоздаёт снимки в `public/presentation/screenshots/`. Для неё нужен установленный Google Chrome по пути `C:/Program Files/Google/Chrome/Application/chrome.exe`.

`npm run screenshots:check` проверяет страницу презентации на ширинах 1440, 390 и 320 px и сохраняет два контрольных снимка. Скрипты используют временные контексты браузера и не обращаются к открытым вкладкам и профилям.
