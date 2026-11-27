import * as React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from './Button'

describe('Button', () => {
    it('renders', () => {
        render(<Button>Save</Button>)
        expect(screen.getByRole('button', { name: 'Save' })).toBeInstanceOf(HTMLButtonElement)
    })

    it('calls onClick with value and name', async () => {
        const onClick = jest.fn()
        render(<Button value="cut" name="tool" onClick={onClick}>Save</Button>)

        await userEvent.click(screen.getByRole('button', { name: 'Save' }))

        expect(onClick).toHaveBeenCalledTimes(1)
        expect(onClick.mock.calls[0][0]).toMatchObject({ value: 'cut', name: 'tool' })
    })

    it('does not call onClick when disabled', async () => {
        const onClick = jest.fn()
        render(<Button disabled value="cut" name="tool" onClick={onClick}>Save</Button>)

        await userEvent.click(screen.getByRole('button', { name: 'Save' }))

        expect(onClick).not.toHaveBeenCalled()
    })
})
