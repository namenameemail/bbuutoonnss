import type { Meta, StoryObj } from '@storybook/react-vite'
import { ButtonSelect } from './ButtonSelect'

const meta = {
    component: ButtonSelect,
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
