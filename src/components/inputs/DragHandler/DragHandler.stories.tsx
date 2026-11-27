import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DragHandler } from './DragHandler'

const meta = {
    component: DragHandler,
} satisfies Meta<typeof DragHandler>

export default meta

type Story = StoryObj<typeof meta>

export const Drag: Story = {
    render: function Drag() {
        const [point, setPoint] = React.useState({ x: 0, y: 0 })
        return (
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <DragHandler
                    onChange={(event) => {
                        setPoint({ x: event.x, y: event.y })
                    }}
                    style={{
                        width: 120,
                        height: 80,
                        background: 'lightgrey',
                        border: '1px solid #ababab',
                    }}
                />
                <span>{point.x}, {point.y}</span>
            </div>
        )
    },
}
