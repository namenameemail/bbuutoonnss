import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { BlurEnterNumberInput } from './BlurEnterNumberInput'

const meta = {
    component: BlurEnterNumberInput,
    args: {
        value: 1,
        changeOnBlur: true,
        changeOnEnter: true,
        onChange: () => {},
    },
} satisfies Meta<typeof BlurEnterNumberInput>

export default meta

type Story = StoryObj<typeof meta>

export const Commit: Story = {
    render: function Commit(args) {
        const [value, setValue] = React.useState(args.value)
        return (
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <BlurEnterNumberInput
                    {...args}
                    value={value}
                    onChange={(next) => {
                        if (typeof next === 'number') setValue(next)
                    }}
                />
                <span>{value}</span>
            </div>
        )
    },
}
