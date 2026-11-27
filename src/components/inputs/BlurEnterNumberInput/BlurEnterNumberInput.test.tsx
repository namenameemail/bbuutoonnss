import * as React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BlurEnterNumberInput } from './BlurEnterNumberInput'

function input() {
    return screen.getByRole('spinbutton') as HTMLInputElement
}

describe('BlurEnterNumberInput', () => {
    it('commits the typed number on blur', async () => {
        const onChange = jest.fn()
        render(<BlurEnterNumberInput value={1} onChange={onChange} changeOnBlur />)

        await userEvent.clear(input())
        await userEvent.type(input(), '4')
        fireEvent.blur(input())

        expect(onChange).toHaveBeenCalledWith(4)
    })

    it('commits the typed number on Enter', async () => {
        const onChange = jest.fn()
        render(<BlurEnterNumberInput value={1} onChange={onChange} changeOnEnter />)

        await userEvent.clear(input())
        await userEvent.type(input(), '4{Enter}')

        expect(onChange).toHaveBeenCalledWith(4)
    })

    it('does not commit an unparsed draft and restores value', () => {
        const onChange = jest.fn()
        render(<BlurEnterNumberInput value={1} onChange={onChange} changeOnBlur />)

        fireEvent.change(input(), { target: { value: 'nope' } })
        fireEvent.blur(input())

        expect(onChange).not.toHaveBeenCalled()
        expect(input().value).toBe('1')
    })
})
