import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { NumberDragPointerLockInput } from './NumberDragPointerLockInput'

const meta = {
    component: NumberDragPointerLockInput,
    args: {
        value: 10,
        pointerLock: false,
        onChange: () => {},
    },
} satisfies Meta<typeof NumberDragPointerLockInput>

export default meta

type Story = StoryObj<typeof meta>

export const Drag: Story = {
    render: function Drag(args) {
        const [value, setValue] = React.useState(args.value)
        return (
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <div style={{ width: 80 }}>
                    <NumberDragPointerLockInput
                        {...args}
                        value={value}
                        onChange={setValue}
                    />
                </div>
                <span>{value}</span>
            </div>
        )
    },
}
