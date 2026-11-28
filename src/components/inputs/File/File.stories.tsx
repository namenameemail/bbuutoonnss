import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { File } from '.'

const description = [
    'Кнопка, открывающая выбор файла. Выглядит как кнопка, а не как стандартное поле файла.',
    'Подпись передаётся в `children`, `onChange` получает выбранные файлы. После выбора поле сбрасывается, поэтому тот же файл можно выбрать повторно. `autofocus` и `autoblur` ставят и снимают фокус при наведении.',
].join('\n\n')

const meta = {
    component: File,
    args: {
        name: 'file',
        children: 'Open',
    },
    parameters: {
        docs: {
            description: {
                component: description,
            },
        },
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
