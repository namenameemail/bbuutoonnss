import * as React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CycledToggle, CycledToggleImperativeHandlers } from './CycledToggle'

const items = [
    { value: 'a', text: 'A' },
    { value: 'b', text: 'B' },
]

describe('CycledToggle', () => {
    it('shows the current item', () => {
        render(<CycledToggle items={items} value="b" onChange={() => {}} />)

        expect(screen.getByRole('button', { name: 'B' })).toBeInstanceOf(HTMLButtonElement)
    })

    it('shows the empty text when the value is missing', () => {
        render(<CycledToggle items={items} value="missing" onChange={() => {}} />)

        expect(screen.getByRole('button', { name: '-' })).toBeInstanceOf(HTMLButtonElement)
    })

    it('moves to the next item on click and wraps to the first', async () => {
        const onChange = jest.fn()
        const { rerender } = render(<CycledToggle items={items} value="a" onChange={onChange} />)

        await userEvent.click(screen.getByRole('button', { name: 'A' }))
        expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ value: 'b', item: items[1], name: undefined }))

        rerender(<CycledToggle items={items} value="b" onChange={onChange} />)
        await userEvent.click(screen.getByRole('button', { name: 'B' }))
        expect(onChange).toHaveBeenLastCalledWith(expect.objectContaining({ value: 'a', item: items[0] }))
    })

    it('emits null after the last item when empty is allowed', async () => {
        const onChange = jest.fn()
        render(<CycledToggle items={items} value="b" nullAble onChange={onChange} />)

        await userEvent.click(screen.getByRole('button', { name: 'B' }))

        expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ value: null, item: null }))
    })

    it('selects the first item on mount when there is no value', () => {
        const onChange = jest.fn()
        render(<CycledToggle items={items} onChange={onChange} />)

        expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ value: 'a', item: items[0] }))
    })

    it('cycles from the imperative click', () => {
        const onChange = jest.fn()
        const ref = React.createRef<CycledToggleImperativeHandlers>()
        render(<CycledToggle ref={ref} items={items} value="a" onChange={onChange} />)

        ref.current?.click()

        expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ value: 'b' }))
    })
})
