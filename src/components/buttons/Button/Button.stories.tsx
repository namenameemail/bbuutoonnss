import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'

const description = [
    'Базовая кнопка библиотеки. На ней построены остальные кнопки и списки выбора.',
    'Обработчики (`onClick`, `onDoubleClick`, `onMouseEnter`, `onFocus` и другие) получают не DOM-событие, а объект с `value`, `name` и `data`, поэтому один обработчик можно повесить на много кнопок. Через `ref` кнопку можно сфокусировать, убрать фокус или нажать из кода. `pressed` показывает нажатое состояние, размер задаётся `width` и `height`, цвета — переменными `--bb-button-bg` и `--bb-button-color`.',
].join('\n\n')

const meta = {
    component: Button,
    parameters: {
        docs: {
            description: {
                component: description,
            },
        },
    },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
    args: {
        children: 'Save',
    },
}

export const Pressed: Story = {
    args: {
        children: 'Save',
        pressed: true,
    },
}

export const Disabled: Story = {
    args: {
        children: 'Save',
        disabled: true,
    },
}

export const Colored: Story = {
    render: () => (
        <div style={{ '--bb-button-bg': 'black', '--bb-button-color': 'white' } as React.CSSProperties}>
            <Button>Save</Button>
        </div>
    ),
}
