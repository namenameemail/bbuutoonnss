import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { BlurEnterNumberInput } from './BlurEnterNumberInput'

const description = [
    'Число. Пока его печатают, наружу оно не уходит. Наружу уходит по уходу фокуса (`changeOnBlur`), по Enter (`changeOnEnter`) или на каждый символ (`changeOnChange`). `resetOnBlur` возвращает поле к внешнему значению, если подтверждения не было.',
    'Для чисел, которые нельзя применять на каждый символ: размер, координата, шаг.',
    'Варианты: подтверждение по blur, по Enter, сразу при вводе, сброс при уходе фокуса.',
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
