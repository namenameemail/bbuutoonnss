import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { HiddenScroll } from './HiddenScroll'
import './HiddenScroll.stories.css'

const items = ['one', 'two', 'three', 'four', 'five']

const description = [
    'Контейнер со скрытой полосой прокрутки. `direction` — `horizontal` или `vertical`. У горизонтального вертикальное колесо прокручивает вбок. `ref` указывает на сам скролл.',
    'Для длинного ряда кнопок, ленты кадров, списка, который не должен показывать полосу.',
    'Варианты: горизонтальный и вертикальный. Перевод колеса в скролл выключается через `wheelToScroll={false}`.',
].join('\n\n')

const meta = {
    component: HiddenScroll,
    args: {
        children: 'scroll',
    },
    parameters: {
        docs: {
            description: {
                component: description,
            },
        },
    },
} satisfies Meta<typeof HiddenScroll>

export default meta

type Story = StoryObj<typeof meta>

export const Horizontal: Story = {
    render: function Horizontal() {
        return (
            <HiddenScroll className="hidden-scroll-story--horizontal" direction="horizontal">
                {items.map((item) => (
                    <div key={item} className="hidden-scroll-story__item">{item}</div>
                ))}
            </HiddenScroll>
        )
    },
}

export const Vertical: Story = {
    render: function Vertical() {
        return (
            <HiddenScroll className="hidden-scroll-story--vertical" direction="vertical">
                {items.map((item) => (
                    <div key={item} className="hidden-scroll-story__item">{item}</div>
                ))}
            </HiddenScroll>
        )
    },
}
