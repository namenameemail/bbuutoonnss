import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { BlurEnterTextInput } from './BlurEnterTextInput'

const meta = {
    component: BlurEnterTextInput,
    args: {
        value: 'red',
        changeOnBlur: true,
        changeOnEnter: true,
        datalist: ['red', 'green', 'blue'],
        onChange: () => {},
    },
} satisfies Meta<typeof BlurEnterTextInput>

export default meta

type Story = StoryObj<typeof meta>

export const Commit: Story = {
    render: function Commit(args) {
        const [value, setValue] = React.useState(args.value)
        return (
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <BlurEnterTextInput
                    {...args}
                    value={value}
                    onChange={setValue}
                />
                <span>{value}</span>
            </div>
        )
    },
}
