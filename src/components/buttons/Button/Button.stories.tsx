import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'

const description = [
    'Кнопка. Клик, двойной клик, наведение и фокус отдают `value`, `name` и `data`. Снаружи можно поставить фокус, снять его и нажать кнопку.',
    'Для команд в панели: сохранить, отменить, открыть.',
    'Варианты: обычная, нажатая (`pressed`), выключенная (`disabled`). Размер задаётся `width` и `height`. Цвет берётся из `--bb-button-bg` и `--bb-button-color` на самой кнопке или на родителе.',
].join('\n\n')

const meta = {
    component: Button,
    parameters: {
        docs: {
            description: {
                component: description,
            },
        },
    },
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
