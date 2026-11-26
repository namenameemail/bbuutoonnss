import React, { useCallback } from 'react'
import cn from 'classnames'
import { DragHandler } from '../DragHandler'
import { DragEvent } from '../DragHandler/types'
import { BlurEnterNumberInput, BlurEnterInputProps } from '../BlurEnterNumberInput/BlurEnterNumberInput'
import {
    NumberDragDirection,
    clampNumber,
    getNumberDragDelta,
    scaleNumberDragDelta,
} from './numberDrag'
import './NumberDragPointerLockInput.css'

export interface NumberDragPointerLockInputProps extends Omit<BlurEnterInputProps, 'onChange' | 'value' | 'type'> {
    value: number
    onChange: (value: number) => void
    direction?: NumberDragDirection
    min?: number
    max?: number
    angle?: number
    pointerLock?: boolean
    dragClassName?: string
    dragPixelsPerStep?: number
}

export function NumberDragPointerLockInput(props: NumberDragPointerLockInputProps) {
    const {
        value,
        onChange,
        direction = NumberDragDirection.ny,
        min,
        max,
        angle,
        pointerLock = true,
        className,
        dragClassName,
        disabled,
        placeholder,
        title,
        onDebug,
        dragPixelsPerStep = 1,
        ...inputProps
    } = props

    const handleDragChange = useCallback((event: DragEvent, _e: PointerEvent, savedValue: number = 0) => {
        const delta = scaleNumberDragDelta(
            getNumberDragDelta[direction](event.x, event.y),
            dragPixelsPerStep,
        )
        const nextValue = clampNumber(savedValue + delta, min, max)

        onDebug?.({
            event: 'drag',
            previousValue: savedValue,
            nextValue,
            delta,
            isDragStart: event.isDragStart,
            isDragEnd: event.isDragEnd,
        })

        onChange(nextValue)
    }, [onChange, direction, min, max, onDebug, dragPixelsPerStep])

    const handleInputChange = useCallback((nextValue: number | undefined) => {
        const numericValue = typeof nextValue === 'number' && Number.isFinite(nextValue)
            ? nextValue
            : Number(nextValue)

        if (!Number.isFinite(numericValue)) {
            return
        }

        const clamped = clampNumber(numericValue, min, max)

        onDebug?.({
            event: 'commit',
            nextValue: clamped,
            value,
        })

        onChange(clamped)
    }, [onChange, min, max, onDebug, value])

    return (
        <DragHandler<number>
            angle={angle}
            saveValue={value}
            onChange={handleDragChange}
            pointerLock={pointerLock}
            className={cn('number-drag-pointer-lock-input', dragClassName, className)}
        >
            <BlurEnterNumberInput
                {...inputProps}
                value={value}
                onChange={handleInputChange}
                onDebug={onDebug}
                changeOnChange={inputProps.changeOnChange ?? false}
                changeOnBlur={inputProps.changeOnBlur ?? true}
                changeOnEnter={inputProps.changeOnEnter ?? true}
                resetOnBlur={inputProps.resetOnBlur ?? false}
                disabled={disabled}
                placeholder={placeholder}
                title={title ?? placeholder}
            />
        </DragHandler>
    )
}
