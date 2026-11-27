# Справочник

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

Префикс `_` у папок (`_DivDragHandler`, `_BlurEnterTextInputWithSuggestions`) — внутренние или экспериментальные варианты. Из пакета они не экспортируются.

## Скролл (`components/scroll/`)

| Компонент | Назначение |
|-----------|------------|
| **HiddenScroll** | Контейнер со скрытым scrollbar. `direction`: `horizontal` \| `vertical`. Для horizontal по умолчанию вертикальное колесо → горизонтальный скролл. `forwardRef` на scroll-элемент. |

## Кнопки (`components/buttons/`)

| Компонент | Назначение |
|-----------|------------|
| **Button** | Базовая кнопка. Поддерживает `value`, `name`, `data`, `pressed`, `disabled`, размеры, все mouse/focus события. Imperative API: `focus`, `blur`, `click`, `getElement`. |
| **ButtonSelect** | Кнопка с состоянием выбора (`selected`). Обёртка над `Button` с визуальным highlight. |
| **SelectButtons** | Горизонтальная или многострочная группа `ButtonSelect` из массива `items`. `onChange` при клике. `getValue`/`getText` для маппинга item → value/label. Imperative: `focus`, `nextValue`, `prevValue`. |
| **SelectDrop** | Dropdown на базе `SelectButtons`: кнопка показывает текущее значение, по клику раскрывает список. `nullAble`, `nullText`. Imperative: `open`, `focus`. |
| **SelectVideoDevice** | `SelectDrop` и автозагрузка `videoinput` устройств через `getUserMedia` и `enumerateDevices`. `onSelect(MediaDeviceInfo)`. |
| **KeyboardJSTrigger** | Невидимый слушатель клавиш (библиотека `keyboardjs`). `keyValue`, `withShift`, `withInputs`. Колбэки `onPress`/`onRelease`. |

Вид кнопки задаётся переменными на ней или на родителе: `--bb-button-bg`, `--bb-button-color`, `--bb-button-width`, `--bb-button-height`, `--bb-button-font-size`, `--bb-button-border-color`, `--bb-button-focus-outline`. Панель задаёт `--bb-button-bg` и `--bb-button-color`, и кнопки внутри берут эти значения. Одна кнопка по-прежнему получает свой вид через `className`.

## Поля ввода (`components/inputs/`)

| Компонент | Назначение |
|-----------|------------|
| **BlurEnterNumberInput** | Числовой input с отложенным коммитом: `changeOnBlur`, `changeOnEnter`, `resetOnBlur`. Локальный стейт до подтверждения. |
| **BlurEnterTextInput** | Текстовый input с тем же паттерном и опциональный `datalist`. `changeOnChange` для мгновенного обновления. |
| **BlurEnterTextInputWithSuggestions** | Текстовый input и выпадающие подсказки из `strings`. Навигация ↑↓, Enter выбирает. В коде помечен как незавершённый. |
| **DragHandler** | Div-область для pointer-drag. События `onDragStart`/`onDrag`/`onDragEnd`/`onChange` с `DragEvent` (x, y, startEvent). Поддержка `angle` (поворот координат), `pointerLock`, `saveValue`. Это основной drag-компонент пакета. |
| **DropFile** | Зона drag-and-drop файлов. `onDrop(files)`, визуальный state `drag`. |
| **File** | Скрытый `<input type="file">` за кастомной кнопкой (`children`). `onChange(files)`, `autofocus`/`autoblur` при hover. |

### Внутренние

Эти компоненты в `src/index.tsx` не экспортируются.

| Компонент | Назначение |
|-----------|------------|
| **_DivDragHandler** | Старая версия drag на `MouseEvent` (pageX/pageY). Заменён на `DragHandler` (PointerEvent). |
| **_DivDragHandler2** | Упрощённый drag без `onChange`; используется только в children form. |
| **_DivDragWithPointerLock** | Drag через `requestPointerLock` на canvas. Накопление `movementX/Y`. |

## CameraService (`components/CameraService/`)

Класс для захвата видео с камеры. Это не React-компонент.

- `init({ width, height, device })` — создаёт скрытые `video` и `canvas`
- `start()` / `stop()` / `pause()` / `resume()`
- `setDevice(MediaDeviceInfo)` — переключение камеры на лету
- `receiveImageData()` / `receiveImageDataData()` / `receiveImage()` — кадр с canvas

Используется вместе с `SelectVideoDevice` и `getVideoDevices`.

## Хуки (`hooks/`)

| Хук | Назначение |
|-----|------------|
| **useIsActive** | `[value, { handleActivate, handleDeactivate }]`. Универсальный стейт «активности» (drag, focus и т.д.). |
| **useBoolean** | `[bool, setTrue, setFalse]`. |
| **useMove** | Отслеживание mousemove/mouseup от точки старта. Возвращает `startMove(e)`. |
| **useDrag** | Drag с векторной математикой: `onChange(vec, e)` относительно `startValue`, `scale`. Возвращает `[isDragging, startDragPoint]`. |
| **useKeydown** | `document.addEventListener('keydown', callback)`. |
| **useClickOutside** | Вызов `handler` при клике вне `ref` (по умолчанию `mousedown`). |

## Утилиты (`utils/`)

| Модуль | Экспорт | Назначение |
|--------|---------|------------|
| **important** | `quadNumberFormat`, `getRandomColor`, `CSS_COLOR_NAMES` | Форматирование строк, случайный hex-цвет, список CSS-имён цветов. |
| **files** | `saveFile`, `saveJson`, `readImageFile`, `readFileBlob` | Скачивание по имени файла, скачивание JSON, чтение изображения как `Image`, чтение файла как Blob. |
| **geometry** | `rotate`, `rotateArray` | Поворот точки или массива координат на угол (градусы). Используется в drag-компонентах. |
| **geometry/vector** | `Vector`, `vectorAdd`, `vectorMul`, `createVector` | Векторная арифметика для `useDrag`. |

## Паттерны

- События кнопок передают `ButtonEventData`: `{ value, name, e, data }`.
- Селекторы работают с произвольными `items`; по умолчанию `item.value` и `item.text`.
- BlurEnter-инпуты держат локальный стейт и коммитят его по blur или Enter, не на каждый keystroke. Исключение — `changeOnChange`.
- Стили лежат в `.css` рядом с компонентом. Общий вход стилей — `export.css`.
- Тесты — Jest, файл `*.test.tsx` рядом с компонентом.
