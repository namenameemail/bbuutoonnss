import * as React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SelectButtons, SelectButtonsImperativeHandlers } from './SelectButtons'
import { ButtonSelectImperativeHandlers, ButtonSelectProps } from '../ButtonSelect'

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

    it('renders a substitute button', () => {
        const Slot = React.forwardRef<ButtonSelectImperativeHandlers, ButtonSelectProps>(function Slot({children}, ref) {
            React.useImperativeHandle(ref, () => ({
                focus() {},
                blur() {},
                getElement: () => null,
                click() {},
            }), [])
            return <button type="button" data-slot="yes">{children}</button>
        })

        render(<SelectButtons items={items} value="a" component={Slot} getComponentProps={() => ({'data-extra': '1'})} />)

        expect(screen.getByRole('button', {name: 'A'}).getAttribute('data-slot')).toBe('yes')
    })

    it('focuses the first button when nothing is selected', () => {
        const ref = React.createRef<SelectButtonsImperativeHandlers>()
        render(<SelectButtons ref={ref} items={items} />)

        expect(ref.current?.focus()).toBe(true)
        expect(document.activeElement).toBe(screen.getByRole('button', { name: 'A' }))
    })
})
