# Tarot Online — запуск и GitHub Pages

## Локальный запуск

Нужны Node.js 20+ и npm (либо pnpm). Распакуйте архив, откройте терминал в папке `tarotread` и выполните:

```bash
npm install
npm run dev
```

Откройте адрес, напечатанный Vite (обычно `http://localhost:5173`). Чтобы проверить production-версию локально:

```bash
npm run build
npm run preview
```

Папка `dist/` — готовый статический сайт; `vite preview` предназначен для локальной проверки, а не для постоянного production-хостинга.

## Публикация в GitHub Pages через Actions

1. Создайте публичный GitHub-репозиторий, например `tarot-online`.
2. Загрузите в корень репозитория содержимое распакованной папки `tarotread` (включая `.github/workflows/pages.yml`, `package.json` и `package-lock.json`). Не загружайте `node_modules/` или локальную папку `dist/`.
3. В GitHub откройте **Settings → Pages → Build and deployment → Source**, выберите **GitHub Actions**.
4. Отправьте файлы в ветку `main` (commit/push). Workflow автоматически установит зависимости, соберёт сайт в `dist/` и опубликует его.
5. Откройте **Actions**, дождитесь успешного задания `Publish Tarot app to GitHub Pages`. Адрес появится в шаге deploy и в **Settings → Pages**; для проекта обычно это `https://<имя-пользователя>.github.io/<имя-репозитория>/`.

В `vite.config.js` базовый URL автоматически строится из `GITHUB_REPOSITORY` в GitHub Actions. Поэтому CSS, JavaScript и локальные JSON-данные работают в подпапке проекта. При локальном запуске используется относительный путь.

## Особенности

Это полностью клиентское приложение: сервер и база данных для раскладов не нужны. Карты и позиции берутся из файлов `public/cards.json` и `public/catalog.json`; изображения карт загружаются с Wikimedia Commons. Изменения локального проекта попадают на сайт после commit/push; повторная сборка/публикация выполняется GitHub Actions.
