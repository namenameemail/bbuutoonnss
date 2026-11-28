import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { NumberDragPointerLockInput } from './NumberDragPointerLockInput'

const description = [
    'Число, которое меняют перетаскиванием и вводом. Тянешь — значение идёт по оси `direction`: `x`, `y`, `nx`, `ny`. `min` и `max` ограничивают его. `pointerLock` прячет курсор на время жеста. Ввод подтверждается так же, как у числа.',
    'Для координаты и размера, где удобнее тянуть, чем печатать.',
    'Варианты: направление перетаскивания, с захватом курсора и без, с границами `min` и `max`.',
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
