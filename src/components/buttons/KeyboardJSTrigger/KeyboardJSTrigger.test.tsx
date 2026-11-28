import * as React from 'react'
import { render } from '@testing-library/react'
import { KeyboardJSTrigger } from './KeyboardJSTrigger'

function setup() {
    const onPress = jest.fn()
    render(<KeyboardJSTrigger withInputs onPress={onPress} />)
    const input = document.createElement('input')
    document.body.appendChild(input)
    input.focus()
    const send = (...events: Event[]) => events.forEach((event) => input.dispatchEvent(event))
    const pressedKeys = () => onPress.mock.calls.map(([event]) => event.key)
    return { send, pressedKeys }
}

const keydown = (key: string) => new KeyboardEvent('keydown', { key, bubbles: true })
const keyup = (key: string) => new KeyboardEvent('keyup', { key, bubbles: true })
const insert = (data: string) => new InputEvent('beforeinput', { bubbles: true, inputType: 'insertText', data })

describe('KeyboardJSTrigger in a text field', () => {
    it('reports a russian letter inserted after keyup', () => {
        const { send, pressedKeys } = setup()

        send(keydown('Process'), keyup('Process'), insert('ф'))

        expect(pressedKeys()).toEqual(['ф'])
    })

    it('reports a russian letter from keydown once', () => {
        const { send, pressedKeys } = setup()

        send(keydown('ж'), insert('ж'), keyup('ж'))

        expect(pressedKeys()).toEqual(['ж'])
    })

    it('reports non-character keys', () => {
        const { send, pressedKeys } = setup()

        send(keydown('Enter'), keyup('Enter'))

        expect(pressedKeys()).toEqual(['Enter'])
    })
})
