import type { Meta, StoryObj } from '@storybook/react-vite'
import { ButtonSelect } from './ButtonSelect'

const description = [
    'Кнопка выбора. Это кнопка с состоянием `selected`: выбранная выглядит иначе, и `selected` приходит в событиях.',
    'Для одного пункта, который включают и выключают: инструмент, слой, режим.',
    'Варианты: обычная и выбранная. Нажатие, выключение и цвет задаются так же, как у кнопки.',
].join('\n\n')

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
    args: {
        children: 'Cut',
    },
}

export const Selected: Story = {
    args: {
        children: 'Cut',
        selected: true,
    },
}
