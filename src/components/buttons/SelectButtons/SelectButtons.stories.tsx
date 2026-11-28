import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { SelectButtons } from './SelectButtons'

const items = [
    { value: 'a', text: 'A' },
    { value: 'b', text: 'B' },
    { value: 'c', text: 'C' },
]

const description = [
    'Ряд кнопок выбора. Пункты берутся из `items`. Подпись и значение — из `text` и `value` или из `getText` и `getValue`. Клик вызывает `onChange`. Снаружи можно сфокусировать ряд и перейти к соседнему пункту.',
    'Для нескольких взаимоисключающих вариантов в одну строку: режим, ось, фильтр.',
    'Варианты: один выбранный пункт. С `nullAble` повторный клик снимает выбор. `width` задаёт ширину кнопки, `br` — ширину ряда, кнопки переносятся на следующую строку.',
].join('\n\n')

const meta = {
    component: SelectButtons,
    args: {
        items,
        value: 'b',
    },
    parameters: {
        docs: {
            description: {
                component: description,
            },
        },
    },
} satisfies Meta<typeof SelectButtons>

export default meta

type Story = StoryObj<typeof meta>

export const Chosen: Story = {
    render: function Chosen(args) {
        const [value, setValue] = React.useState(args.value)
        return (
            <SelectButtons
                {...args}
                value={value}
                onChange={(data) => {
                    if (typeof data?.value === 'string') setValue(data.value)
                }}
            />
        )
    },
}
