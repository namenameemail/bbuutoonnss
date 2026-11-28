import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { BlurEnterNumberInput } from './BlurEnterNumberInput'

const description = [
    'Числовое поле, которое отдаёт значение не на каждый символ, а когда ввод закончен.',
    'Когда отдавать значение, настраивается флагами: `changeOnBlur` — при потере фокуса, `changeOnEnter` — по Enter, `changeOnChange` — сразу при вводе. `resetOnBlur` возвращает внешнее значение, если ввод не подтвердили.',
].join('\n\n')

const meta = {
    component: BlurEnterNumberInput,
    args: {
        value: 1,
        changeOnBlur: true,
        changeOnEnter: true,
        onChange: () => {},
    },
    parameters: {
        docs: {
            description: {
                component: description,
            },
        },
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
