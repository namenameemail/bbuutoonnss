Закрыт 2026-11-27.

# 08.01. Запуск Storybook

## Сейчас

`.storybook/` на старом API: `configure`, `addon-knobs`, webpack и `awesome-typescript-loader`. В `package.json` Storybook нет. Файлов историй нет. Рядом лежит неподключённый набросок темы `.storybook/style.ts`.

## Сделать

1. Убрать старый `.storybook/`. Полуживой конфиг не оставлять.
2. Поставить Storybook под Vite и React, тот же React 18, что в пакете.
3. Скрипт `npm run storybook`. Одна история кнопки, чтобы было видно, что сборка живая и стили кнопки подхватились.

## Готово когда

`npm run storybook` открывается. На странице видна кнопка со своим обычным видом. Старого конфига с knobs и webpack нет.
