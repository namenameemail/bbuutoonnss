import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { SelectDrop } from './SelectDrop'

const items = [
    { value: 'a', text: 'A' },
    { value: 'b', text: 'B' },
    { value: 'c', text: 'C' },
]

const description = [
    'Выпадающий список. То же, что `SelectButtons`, но пункты скрыты, пока список не открыт.',
    'API как у `SelectButtons`. Стрелки на закрытом списке переключают значение, не открывая его. `nullText` — подпись пустого значения. Через `ref` список можно открыть или сфокусировать из кода.',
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

function ChosenView(props: React.ComponentProps<typeof SelectDrop>) {
    const [value, setValue] = React.useState(props.value)
    return (
        <SelectDrop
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
