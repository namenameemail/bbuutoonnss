import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { KeyboardJSTrigger } from './KeyboardJSTrigger'

const description = [
    'Горячая клавиша в виде компонента: пока он смонтирован, клавиша работает, после размонтирования отвязывается. На экране ничего не рисует.',
    'Сочетание задаётся в `codeValue` в формате keyboardjs, например `ctrl + z`. `keyValue` дополнительно сверяет `e.key`, `withShift` требует зажатый Shift. `onPress` и `onRelease` вызываются при нажатии и отпускании, автоповтор отключён. Пока фокус в поле ввода, триггер не срабатывает, если не включён `withInputs`.',
].join('\n\n')

function LastKeyView({ withInputs }: { withInputs?: boolean }) {
    const [key, setKey] = React.useState('')
    return (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <KeyboardJSTrigger
                withInputs={withInputs}
                onPress={(event) => {
                    if (typeof event?.key === 'string') setKey(event.key)
                }}
            />
            <input />
            <span>{key}</span>
        </div>
    )
}

const meta = {
    component: KeyboardJSTrigger,
    args: {
        withInputs: false,
    },
    argTypes: {
        withInputs: {
            control: 'boolean',
        },
    },
    parameters: {
        controls: {
            include: ['withInputs'],
        },
        docs: {
            description: {
                component: description,
            },
        },
    },
    render: (args) => <LastKeyView withInputs={args.withInputs} />,
} satisfies Meta<typeof KeyboardJSTrigger>

export default meta

type Story = StoryObj<typeof meta>

export const LastKey: Story = {}
