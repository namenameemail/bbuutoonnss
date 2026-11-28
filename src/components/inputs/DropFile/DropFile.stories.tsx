import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DropFile } from './DropFile'
import './DropFile.stories.css'

const description = [
    'Зона, куда бросают файлы. `onDrop` получает список файлов. Пока файл над зоной, у блока состояние `drag`: поверх содержимого кладётся слой, по нему можно сменить вид.',
    'Для загрузки картинки или проекта перетаскиванием в панель.',
    'Варианты: пустая зона или зона со своим содержимым через `children`.',
].join('\n\n')

const meta = {
    component: DropFile,
    parameters: {
        docs: {
            description: {
                component: description,
            },
        },
    },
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
