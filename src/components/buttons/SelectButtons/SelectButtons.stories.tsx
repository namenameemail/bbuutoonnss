import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { SelectButtons } from './SelectButtons'

const items = [
    { value: 'a', text: 'A' },
    { value: 'b', text: 'B' },
    { value: 'c', text: 'C' },
]

const description = [
    'Выбор одного значения из списка, показанного рядом кнопок.',
    '`items` может быть любым массивом: подпись и значение берутся через `getText` и `getValue`, по умолчанию из полей `text` и `value`. `onChange` получает новое значение и сам пункт. `nullAble` позволяет снять выбор повторным кликом. `width` задаёт ширину кнопки, `br` — сколько кнопок в строке. Через `ref` можно переключиться на следующий или предыдущий пункт.',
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

function ChosenView(props: React.ComponentProps<typeof SelectButtons>) {
    const [value, setValue] = React.useState(props.value)
    return (
        <SelectButtons
            {...props}
            value={value}
            onChange={(data) => {
                props.onChange?.(data)
                setValue(data?.value ?? null)
            }}
        />
    )
}

export const Chosen: Story = {
    render: (args) => <ChosenView {...args} />,
}
