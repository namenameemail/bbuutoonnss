# 04. Типы

## Сейчас

В `tsconfig.json` стоит `strict: true` и тут же `noImplicitAny: false`, `strictNullChecks: false`. Строгость выключена.

У кнопки в пропах есть `[prop: string]: any`. `value`, `data` и событие тоже `any`. Опечатка в имени пропа проходит молча.

`useKeydown(callbackF, callbackDep)` без типов. У `File` аргумент `onChange` без типа. Имя типа `ButtonSelectimperativeHandlers` с маленькой `i`.

Выпадающий список принимает `open`, но состояние живёт во внутреннем `_open` и стартует с `false`. Снаружи это выглядит как управляемый проп. Стрелки смотрят на `keyCode`.

## Сделать

1. Оставить `strict` и убрать выключатели `noImplicitAny` и `strictNullChecks`. Починить то, что после этого не соберётся.
2. Убрать `[prop: string]: any` у кнопки. Событие и значение описать типами.
3. Типизировать `useKeydown` и `File.onChange`. Имя типа поправить на `ButtonSelectImperativeHandlers`.
4. Либо `open` реально открывает список, либо пропа в типе нет. Стрелки перевести с `keyCode` на `key`.

## Готово когда

Сборка типов с настоящим `strict` проходит. Кнопка не принимает произвольную строку пропа. Проп `open` либо управляет списком, либо его нет в типе.
