import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { SelectDrop } from './SelectDrop'

const items = [
    { value: 'a', text: 'A' },
    { value: 'b', text: 'B' },
    { value: 'c', text: 'C' },
]

const description = [
    'Выпадающий список. На кнопке видно текущее значение, по клику открывается ряд пунктов. Стрелки меняют значение, не открывая список. Снаружи можно открыть список и поставить фокус.',
    'Когда вариантов много и ряд кнопок не помещается: значение, устройство, пресет.',
    'Варианты: выбранный пункт и пустое значение. Пустое подписывается `nullText`, по умолчанию `null`. `nullAble` позволяет снять выбор.',
].join('\n\n')

const meta = {
    component: SelectDrop,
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
} satisfies Meta<typeof SelectDrop>

export default meta

type Story = StoryObj<typeof meta>

export const Chosen: Story = {
    render: function Chosen(args) {
        const [value, setValue] = React.useState(args.value)
        return (
            <SelectDrop
                {...args}
                value={value}
                onChange={(data) => {
                    if (typeof data?.value === 'string') setValue(data.value)
                }}
            />
        )
    },
}
