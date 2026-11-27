# 07. Линт и Storybook

## Сейчас

`.storybook/` на старом API (`configure`, `addon-knobs`). Storybook не в зависимостях, файлов историй нет.

ESLint нет.

## Сделать

1. Storybook либо удалить, либо довести до запуска с одной историей. Полуживой конфиг не оставлять.
2. Подключить ESLint и скрипт `npm run lint`.

## Готово когда

`npm run lint` запускается. Папки `.storybook` нет, либо Storybook открывается.
