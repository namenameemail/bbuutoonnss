import type { Meta, StoryObj } from '@storybook/react-vite'
import { SelectVideoDevice } from '.'

const meta = {
    component: SelectVideoDevice,
} satisfies Meta<typeof SelectVideoDevice>

export default meta

type Story = StoryObj<typeof meta>

export const Cameras: Story = {}
