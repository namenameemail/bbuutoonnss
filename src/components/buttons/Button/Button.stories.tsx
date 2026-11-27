import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'

const meta = {
    component: Button,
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
