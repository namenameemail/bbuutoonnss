import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { NumberDragPointerLockInput } from './NumberDragPointerLockInput'

const description = [
    'Числовое поле, значение которого можно менять, протягивая мышью по полю. Ввод с клавиатуры тоже работает.',
    '`direction` задаёт, какое движение меняет число: `x`, `y`, `nx` или `ny`. `dragPixelsPerStep` — сколько пикселей движения на единицу, `min` и `max` ограничивают значение. С `pointerLock` курсор прячется и не упирается в край экрана. Ввод с клавиатуры подтверждается так же, как в `BlurEnterNumberInput`.',
].join('\n\n')

function DragView(args: React.ComponentProps<typeof NumberDragPointerLockInput>) {
    const [value, setValue] = React.useState(args.value)
    return (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <div style={{ width: 80, flexShrink: 0 }}>
                <NumberDragPointerLockInput
                    {...args}
                    value={value}
                    onChange={setValue}
                />
            </div>
            <span style={{ userSelect: 'none' }}>{value}</span>
        </div>
    )
}

const meta = {
    component: NumberDragPointerLockInput,
    args: {
        value: 10,
        pointerLock: false,
        onChange: () => {},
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
    render: (args) => <DragView {...args} />,
} satisfies Meta<typeof NumberDragPointerLockInput>

export default meta

type Story = StoryObj<typeof meta>

export const Drag: Story = {}

export const PointerLock: Story = {
    args: {
        pointerLock: true,
    },
}
