import * as React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SelectButtons, SelectButtonsImperativeHandlers } from './SelectButtons'

const items = [
    { value: 'a', text: 'A' },
    { value: 'b', text: 'B' },
]

describe('SelectButtons', () => {
    it('calls onChange with the clicked value', async () => {
        const onChange = jest.fn()
        render(<SelectButtons items={items} value="a" onChange={onChange} />)

        await userEvent.click(screen.getByRole('button', { name: 'B' }))

        expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ value: 'b' }))
    })

    it('focuses the selected button', () => {
        const ref = React.createRef<SelectButtonsImperativeHandlers>()
        render(<SelectButtons ref={ref} items={items} value="b" />)

        expect(ref.current?.focus()).toBe(true)
        expect(document.activeElement).toBe(screen.getByRole('button', { name: 'B' }))
    })

    it('focuses the first button when nothing is selected', () => {
        const ref = React.createRef<SelectButtonsImperativeHandlers>()
        render(<SelectButtons ref={ref} items={items} />)

        expect(ref.current?.focus()).toBe(true)
        expect(document.activeElement).toBe(screen.getByRole('button', { name: 'A' }))
    })
})
