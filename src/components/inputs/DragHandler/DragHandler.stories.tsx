import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DragHandler } from './DragHandler'

const description = [
    'Область перетаскивания. `onDragStart`, `onDrag`, `onDragEnd` и `onChange` получают смещение `x` и `y`. `angle` поворачивает оси. `pointerLock` захватывает курсор. `saveValue` отдаёт значение, которое было в начале жеста.',
    'Для своего контрола: поворот, сдвиг точки, жест по холсту.',
    'Варианты: обычное перетаскивание, с поворотом осей, с захватом курсора.',
].join('\n\n')

const boxStyle = {
    width: 120,
    height: 80,
    background: 'lightgrey',
    border: '1px solid #ababab',
}

function DragView({ pointerLock }: { pointerLock?: boolean }) {
    const [point, setPoint] = React.useState({ x: 0, y: 0 })
    return (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <DragHandler
                pointerLock={pointerLock}
                onChange={(event) => {
                    setPoint({ x: event.x, y: event.y })
                }}
                style={boxStyle}
            />
            <span style={{ userSelect: 'none' }}>{point.x}, {point.y}</span>
        </div>
    )
}

const meta = {
    component: DragHandler,
    args: {
        pointerLock: false,
    },
    argTypes: {
        pointerLock: {
            control: 'boolean',
        },
    },
    parameters: {
        controls: {
            include: ['pointerLock'],
        },
        docs: {
            description: {
                component: description,
            },
        },
    },
    render: (args) => <DragView pointerLock={args.pointerLock} />,
} satisfies Meta<typeof DragHandler>

export default meta

type Story = StoryObj<typeof meta>

export const Unlocked: Story = {}

export const PointerLock: Story = {
    args: {
        pointerLock: true,
    },
}
