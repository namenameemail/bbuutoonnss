import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming'

addons.setConfig({
    theme: create({
        base: 'light',
        brandTitle: 'bbuutoonnss',

        colorPrimary: '#555555',
        colorSecondary: '#6e6e6e',

        appBg: 'lightgrey',
        appContentBg: 'lightgrey',
        appHoverBg: '#c8c8c8',
        appPreviewBg: '#ffffff',
        appBorderColor: '#ababab',
        appBorderRadius: 0,

        fontBase: 'Tahoma, sans-serif',
        fontCode: 'monospace',

        textColor: '#222222',
        textInverseColor: '#ffffff',
        textMutedColor: '#555555',

        barTextColor: '#222222',
        barHoverColor: '#111111',
        barSelectedColor: '#111111',
        barBg: 'lightgrey',

        buttonBg: '#e8e8e8',
        buttonBorder: '#ababab',
        booleanBg: '#e8e8e8',
        booleanSelectedBg: '#6e6e6e',

        inputBg: '#ffffff',
        inputBorder: '#ababab',
        inputTextColor: '#222222',
        inputBorderRadius: 0,
    }),
})
