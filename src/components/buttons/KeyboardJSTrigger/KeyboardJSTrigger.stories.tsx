import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { KeyboardJSTrigger } from './KeyboardJSTrigger'

const meta = {
    component: KeyboardJSTrigger,
} satisfies Meta<typeof KeyboardJSTrigger>

export default meta

type Story = StoryObj<typeof meta>

export const LastKey: Story = {
    render: function LastKey() {
        const [key, setKey] = React.useState('')
        return (
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <KeyboardJSTrigger
                    onPress={(event) => {
                        if (typeof event?.key === 'string') setKey(event.key)
                    }}
                />
                <input />
                <span>{key}</span>
            </div>
        )
    },
}
