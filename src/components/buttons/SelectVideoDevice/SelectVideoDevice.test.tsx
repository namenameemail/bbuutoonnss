import * as React from 'react'
import { render, screen } from '@testing-library/react'
import { getVideoDevices, SelectVideoDevice } from './index'

function mediaDevices(getUserMedia: jest.Mock, enumerateDevices: jest.Mock) {
    Object.defineProperty(navigator, 'mediaDevices', {
        configurable: true,
        value: { getUserMedia, enumerateDevices },
    })
}

const cameras = [
    { deviceId: 'a', kind: 'videoinput', label: 'Cam A' },
    { deviceId: 'b', kind: 'videoinput', label: 'Cam B' },
    { deviceId: 'mic', kind: 'audioinput', label: 'Mic' },
] as MediaDeviceInfo[]

describe('SelectVideoDevice', () => {
    it('requests video only and shows the camera that matches value', async () => {
        const stop = jest.fn()
        const getUserMedia = jest.fn().mockResolvedValue({ getTracks: () => [{ stop }] })
        const enumerateDevices = jest.fn().mockResolvedValue(cameras)
        mediaDevices(getUserMedia, enumerateDevices)

        render(<SelectVideoDevice value="b" />)

        expect(await screen.findByText('Cam B', { selector: '.bbuutoonn-select-drop__value' })).toBeInstanceOf(HTMLButtonElement)
        expect(getUserMedia).toHaveBeenCalledWith({ video: true })
        expect(stop).toHaveBeenCalled()
    })

    it('shows an empty list when camera access is denied', async () => {
        const getUserMedia = jest.fn().mockRejectedValue(new Error('denied'))
        mediaDevices(getUserMedia, jest.fn())

        render(<SelectVideoDevice />)

        expect(await screen.findByRole('button', { name: '-' })).toBeInstanceOf(HTMLButtonElement)
        expect(getUserMedia).toHaveBeenCalledWith({ video: true })
    })
})

describe('getVideoDevices', () => {
    it('returns only video inputs', async () => {
        const getUserMedia = jest.fn().mockResolvedValue({ getTracks: () => [{ stop: jest.fn() }] })
        const enumerateDevices = jest.fn().mockResolvedValue(cameras)
        mediaDevices(getUserMedia, enumerateDevices)

        await expect(getVideoDevices()).resolves.toEqual([cameras[0], cameras[1]])
    })
})
