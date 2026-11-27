import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DropFile } from './DropFile'
import './DropFile.stories.css'

const meta = {
    component: DropFile,
} satisfies Meta<typeof DropFile>

export default meta

type Story = StoryObj<typeof meta>

export const Drop: Story = {
    render: function Drop() {
        const [fileName, setFileName] = React.useState('')
        return (
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <DropFile
                    className="drop-file-story"
                    onDrop={(files) => {
                        setFileName(files[0]?.name ?? '')
                    }}
                >
                    drop
                </DropFile>
                <span>{fileName}</span>
            </div>
        )
    },
}
