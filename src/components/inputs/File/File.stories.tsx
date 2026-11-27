import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { File } from '.'

const meta = {
    component: File,
    args: {
        name: 'file',
        children: 'Open',
    },
} satisfies Meta<typeof File>

export default meta

type Story = StoryObj<typeof meta>

export const Open: Story = {
    render: function Open(args) {
        const [fileName, setFileName] = React.useState('')
        return (
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <File
                    {...args}
                    onChange={(files) => {
                        setFileName(files?.[0]?.name ?? '')
                    }}
                />
                <span>{fileName}</span>
            </div>
        )
    },
}
