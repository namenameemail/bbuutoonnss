import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../buttons/Button'
import { getVideoDevices } from '../buttons/SelectVideoDevice'
import { CameraService } from '.'

function CameraFrame() {
    const holderRef = React.useRef<HTMLDivElement>(null)
    const serviceRef = React.useRef<CameraService | null>(null)
    const frameRef = React.useRef(0)
    const [message, setMessage] = React.useState('')

    React.useEffect(() => {
        const service = new CameraService()
        service.init({ width: 160, height: 120, device: null })
        serviceRef.current = service
        return () => {
            cancelAnimationFrame(frameRef.current)
            service.stop()
        }
    }, [])

    function draw() {
        const service = serviceRef.current
        const holder = holderRef.current
        if (!service || !holder) return
        const canvas = service.receiveImage()
        if (!canvas) return
        if (canvas.parentElement !== holder) {
            holder.replaceChildren(canvas)
        }
        frameRef.current = requestAnimationFrame(draw)
    }

    async function start() {
        const service = serviceRef.current
        if (!service) return
        setMessage('')
        try {
            const devices = await getVideoDevices()
            const device = devices[0]
            if (!device) {
                setMessage('камеры нет')
                return
            }
            await service.setDevice(device)
            await service.start()
            draw()
        } catch {
            service.stop()
            setMessage('камеры нет')
        }
    }

    function stop() {
        cancelAnimationFrame(frameRef.current)
        serviceRef.current?.stop()
        holderRef.current?.replaceChildren()
        setMessage('')
    }

    return (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <Button onClick={start}>start</Button>
            <Button onClick={stop}>stop</Button>
            <div ref={holderRef} />
            {message ? <span>{message}</span> : null}
        </div>
    )
}

const meta = {
    component: CameraFrame,
} satisfies Meta<typeof CameraFrame>

export default meta

type Story = StoryObj<typeof meta>

export const Frame: Story = {}
