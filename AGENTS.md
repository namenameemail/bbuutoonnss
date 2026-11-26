# bbuutoonnss — справочник для агентов

React-библиотека UI-компонентов и утилит для проекта **Rasterscape**.  
Точка входа: `src/index.tsx`. Сборка: Vite → `dist/`.

## Структура

```
src/
├── components/
│   ├── buttons/     # кнопки и селекторы
│   ├── inputs/      # поля ввода, drag, файлы
│   ├── scroll/      # скролл-контейнеры
│   └── CameraService/  # работа с веб-камерой (класс, не React)
├── hooks/           # переиспользуемые хуки
└── utils/           # файлы, геометрия, мелкие хелперы
```

Префикс `_` у папок (`_DivDragHandler`, `_BlurEnterTextInputWithSuggestions`) — внутренние/экспериментальные варианты.

---

## Скролл (`components/scroll/`)

| Компонент | Назначение |
|-----------|------------|
| **HiddenScroll** | Контейнер со скрытым scrollbar. `direction`: `horizontal` \| `vertical`. Для horizontal по умолчанию вертикальное колесо → горизонтальный скролл. `forwardRef` на scroll-элемент. |

---

## Кнопки (`components/buttons/`)

| Компонент | Назначение |
|-----------|------------|
| **Button** | Базовая кнопка. Поддерживает `value`, `name`, `data`, `pressed`, `disabled`, размеры, все mouse/focus события. Imperative API: `focus`, `blur`, `click`, `getElement`. |
| **ButtonSelect** | Кнопка с состоянием выбора (`selected`). Обёртка над `Button` с визуальным highlight. |
| **SelectButtons** | Горизонтальная/многострочная группа `ButtonSelect` из массива `items`. `onChange` при клике. `getValue`/`getText` для маппинга item → value/label. Imperative: `focus`, `nextValue`, `prevValue`. |
| **SelectDrop** | Dropdown на базе `SelectButtons`: кнопка показывает текущее значение, по клику раскрывает список. `nullAble`, `nullText`. Imperative: `open`, `focus`. |
| **SelectVideoDevice** | `SelectDrop` + автозагрузка `videoinput` устройств через `getUserMedia` + `enumerateDevices`. `onSelect(MediaDeviceInfo)`. |
| **KeyboardJSTrigger** | Невидимый слушатель клавиш (библиотека `keyboardjs`). `keyValue`, `withShift`, `withInputs`. Колбэки `onPress`/`onRelease`. |

---

## Поля ввода (`components/inputs/`)

| Компонент | Назначение |
|-----------|------------|
| **BlurEnterNumberInput** | Числовой input с отложенным коммитом: `changeOnBlur`, `changeOnEnter`, `resetOnBlur`. Локальный стейт до подтверждения. |
| **BlurEnterTextInput** | Текстовый input с тем же паттерном + опциональный `datalist`. `changeOnChange` для мгновенного обновления. |
| **BlurEnterTextInputWithSuggestions** | Текстовый input + выпадающие подсказки из `strings`. Навигация ↑↓, Enter выбирает. *WIP* (комментарий в коде). |
| **DragHandler** | Div-область для pointer-drag. События `onDragStart`/`onDrag`/`onDragEnd`/`onChange` с `DragEvent` (x, y, startEvent). Поддержка `angle` (поворот координат), `pointerLock`, `saveValue`. **Основной экспортируемый drag-компонент.** |
| **DropFile** | Зона drag-and-drop файлов. `onDrop(files)`, визуальный state `drag`. |
| **File** | Скрытый `<input type="file">` за кастомной кнопкой (`children`). `onChange(files)`, `autofocus`/`autoblur` при hover. |

### Внутренние (не экспортируются из `index.tsx`)

| Компонент | Назначение |
|-----------|------------|
| **_DivDragHandler** | Старая версия drag на `MouseEvent` (pageX/pageY). Заменён на `DragHandler` (PointerEvent). |
| **_DivDragHandler2** | Упрощённый drag без `onChange`; используется только в children form. |
| **_DivDragWithPointerLock** | Drag через `requestPointerLock` на canvas. Накопление `movementX/Y`. |

---

## CameraService (`components/CameraService/`)

Класс (не React-компонент) для захвата видео с камеры.

- `init({ width, height, device })` — создаёт скрытые `video` + `canvas`
- `start()` / `stop()` / `pause()` / `resume()`
- `setDevice(MediaDeviceInfo)` — переключение камеры на лету
- `receiveImageData()` / `receiveImageDataData()` / `receiveImage()` — кадр с canvas

Используется вместе с `SelectVideoDevice` и `getVideoDevices`.

---

## Хуки (`hooks/`)

| Хук | Назначение |
|-----|------------|
| **useIsActive** | `[value, { handleActivate, handleDeactivate }]`. Универсальный стейт «активности» (drag, focus и т.д.). |
| **useBoolean** | `[bool, setTrue, setFalse]`. |
| **useMove** | Отслеживание mousemove/mouseup от точки старта. Возвращает `startMove(e)`. |
| **useDrag** | Drag с векторной математикой: `onChange(vec, e)` относительно `startValue`, `scale`. Возвращает `[isDragging, startDragPoint]`. |
| **useKeydown** | `document.addEventListener('keydown', callback)`. |
| **useClickOutside** | Вызов `handler` при клике вне `ref` (по умолчанию `mousedown`). |

---

## Утилиты (`utils/`)

| Модуль | Экспорт | Назначение |
|--------|---------|------------|
| **important** | `quadNumberFormat`, `getRandomColor`, `CSS_COLOR_NAMES` | Форматирование строк, случайный hex-цвет, список CSS-имён цветов. |
| **files** | `saveFile`, `saveJson`, `readImageFile`, `readFileBlob` | Скачивание по имени файла, скачивание JSON, чтение изображения как `Image`, чтение файла как Blob. |
| **geometry** | `rotate`, `rotateArray` | Поворот точки/массива координат на угол (градусы). Используется в drag-компонентах. |
| **geometry/vector** | `Vector`, `vectorAdd`, `vectorMul`, `createVector` | Векторная арифметика для `useDrag`. |

---

## Паттерны и соглашения

- **События кнопок** передают `ButtonEventData`: `{ value, name, e, data }`.
- **Селекторы** работают с произвольными `items`; по умолчанию `item.value` / `item.text`.
- **BlurEnter-инпуты** — локальный стейт + коммит по blur/enter, не на каждый keystroke (кроме `changeOnChange`).
- **Стили** — отдельные `.css` рядом с компонентом + общий `export.css`.
- **Тесты** — Jest, рядом с компонентом (`*.test.tsx`).
- **Storybook** — `.storybook/`, webpack-конфиг.

## Сборка

```bash
npm i && npm run build   # dist/
npm link                 # локальная привязка в другой проект
npm test                 # jest
```

## Что не трогать без необходимости

- Закомментированные экспорты в `index.tsx` (`DivDragHandler*`) — legacy, не публичный API.
