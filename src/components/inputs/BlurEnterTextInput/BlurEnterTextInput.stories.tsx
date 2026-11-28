import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { BlurEnterTextInput } from './BlurEnterTextInput'

const description = [
    'Текст с тем же подтверждением, что у числа. `datalist` даёт подсказки браузера. В `onChange` приходят значение и `name`.',
    'Для имени, подписи, цвета словом.',
    'Варианты: подтверждение по blur, по Enter, сразу при вводе, сброс при уходе фокуса. С подсказками или без.',
].join('\n\n')

const meta = {
    component: BlurEnterTextInput,
    args: {
        value: 'red',
        changeOnBlur: true,
        changeOnEnter: true,
        datalist: ['red', 'green', 'blue'],
        onChange: () => {},
    },
    parameters: {
        docs: {
            description: {
                component: description,
            },
        },
    },
} satisfies Meta<typeof BlurEnterTextInput>

export default meta

type Story = StoryObj<typeof meta>

export const Commit: Story = {
    render: function Commit(args) {
        const [value, setValue] = React.useState(args.value)
        return (
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <BlurEnterTextInput
                    {...args}
                    value={value}
                    onChange={setValue}
                />
                <span>{value}</span>
            </div>
        )
    },
}
