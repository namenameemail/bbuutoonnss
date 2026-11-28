import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { ButtonSelect } from './ButtonSelect'

const description = [
    'Кнопка с состоянием «выбрана». Из таких кнопок собран `SelectButtons`, но её можно использовать и отдельно как переключатель.',
    'API как у `Button`, плюс `selected`: выбранная кнопка выглядит иначе, а флаг `selected` приходит в данных событий.',
].join('\n\n')

function ToggleView() {
    const [selected, setSelected] = React.useState(false)
    return (
        <ButtonSelect selected={selected} onClick={() => setSelected((value) => !value)}>
            Cut
        </ButtonSelect>
    )
}

const meta = {
    component: ButtonSelect,
    parameters: {
        docs: {
            description: {
                component: description,
            },
        },
    },
} satisfies Meta<typeof ButtonSelect>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
    render: () => <ToggleView />,
}
