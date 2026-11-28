import React from 'react'
import type { Preview } from '@storybook/react-vite'
import { Description, Stories, Title } from '@storybook/addon-docs/blocks'

const preview: Preview = {
    tags: ['autodocs'],
    parameters: {
        docs: {
            lang: 'ru',
            page: () => (
                <>
                    <Title />
                    <Description />
                    <Stories includePrimary />
                </>
            ),
        },
    },
}

export default preview
