import * as React from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { CameraService } from '../../CameraService'
import { SelectVideoDevice } from '.'

const description = [
    'Выпадающий список камер. При монтировании сам запрашивает доступ к камере и получает список устройств.',
    '`onSelect` получает выбранный `MediaDeviceInfo` или `null` для пустого пункта. Остальные пропсы как у `SelectDrop`. Если список нужен без компонента, есть функция `getVideoDevices`. В примере выбранная камера передаётся в `CameraService`, и её кадр рисуется рядом.',
].join('\n\n')

const meta = {
    component: SelectVideoDevice,
    parameters: {
        docs: {
            description: {
                component: description,
            },
        },
    },
} satisfies Meta<typeof SelectVideoDevice>

export default meta

type Story = StoryObj<typeof meta>

function CamerasView() {
    const holderRef = React.useRef<HTMLDivElement>(null)
    const serviceRef = React.useRef<CameraService | null>(null)
    const frameRef = React.useRef(0)
    const requestRef = React.useRef(0)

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
        if (canvas.parentElement !== holder) holder.replaceChildren(canvas)
        frameRef.current = requestAnimationFrame(draw)
    }

    async function onSelect(device: MediaDeviceInfo | null) {
        const service = serviceRef.current
        if (!service) return
        const request = ++requestRef.current
        cancelAnimationFrame(frameRef.current)
        if (!device) {
            service.stop()
            holderRef.current?.replaceChildren()
            return
        }
        try {
            await service.setDevice(device)
            if (request !== requestRef.current) return
            if (!service.isOn) await service.start()
            if (request !== requestRef.current) return
            draw()
        } catch {
            if (request !== requestRef.current) return
            service.stop()
            holderRef.current?.replaceChildren()
        }
    }

    return (
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
            <SelectVideoDevice onSelect={onSelect} />
            <div
                ref={holderRef}
                style={{ width: 160, height: 120, flexShrink: 0, outline: '1px solid #ccc' }}
            />
        </div>
    )
}

export const Cameras: Story = {
    render: () => <CamerasView />,
}
