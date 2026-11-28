import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { KeyboardJSTrigger } from './KeyboardJSTrigger'

const description = [
    'Слушатель клавиш. На экране ничего не рисует. Ловит нажатие и отпускание и вызывает `onPress` и `onRelease`. `keyValue` ограничивает клавишу, `codeValue` задаёт сочетание, `withShift` требует Shift.',
    'Для горячих клавиш панели: отмена, сохранение, смена инструмента.',
    'Варианты: любая клавиша, конкретная клавиша, с Shift. Пока фокус в поле ввода, клавиша не срабатывает, если не включён `withInputs`.',
].join('\n\n')

const meta = {
    component: KeyboardJSTrigger,
    parameters: {
        docs: {
            description: {
                component: description,
            },
        },
    },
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
