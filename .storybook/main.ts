import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
    stories: ['../src/**/*.stories.tsx'],
    staticDirs: ['./public'],
    addons: ['@storybook/addon-docs'],
    framework: '@storybook/react-vite',
    core: {
        disableWhatsNewNotifications: true,
    },
    features: {
        sidebarOnboardingChecklist: false,
        menuOnboardingChecklist: false,
    },
}

export default config
