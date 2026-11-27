import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { SelectButtons } from './SelectButtons'

const items = [
    { value: 'a', text: 'A' },
    { value: 'b', text: 'B' },
    { value: 'c', text: 'C' },
]

const meta = {
    component: SelectButtons,
    args: {
        items,
        value: 'b',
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
