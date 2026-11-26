import * as React from 'react'
import classNames from 'classnames'
import { applyAxisWheelScroll, type WheelSkipReason } from './wheelAxis'
import './HiddenScroll.css'

export type HiddenScrollDirection = 'horizontal' | 'vertical'

export interface HiddenScrollWheelDebugInfo {
    deltaX: number
    deltaY: number
    combinedDelta: number
    scrollPositionBefore: number
    scrollPositionAfter: number
    prevented: boolean
    handled: boolean
    skipReason?: WheelSkipReason
}

export interface HiddenScrollProps {
    direction?: HiddenScrollDirection
    className?: string
    trackClassName?: string
    wheelToScroll?: boolean
    onWheelDebug?: (info: HiddenScrollWheelDebugInfo) => void
    children: React.ReactNode
}

export const HiddenScroll = React.forwardRef<HTMLDivElement, HiddenScrollProps>(({
    direction = 'horizontal',
    className,
    trackClassName,
    wheelToScroll,
    onWheelDebug,
    children,
}, ref) => {
    const scrollRef = React.useRef<HTMLDivElement | null>(null)
    const resolvedWheelToScroll = wheelToScroll ?? direction === 'horizontal'

    const setScrollRef = React.useCallback((node: HTMLDivElement | null) => {
        scrollRef.current = node

        if (typeof ref === 'function') {
            ref(node)
        } else if (ref) {
            ref.current = node
        }
    }, [ref])

    React.useEffect(() => {
        if (!resolvedWheelToScroll) {
            return
        }

        const scrollEl = scrollRef.current

        if (!scrollEl) {
            return
        }

        const onWheel = (event: WheelEvent) => {
            const result = applyAxisWheelScroll(
                scrollEl,
                direction,
                event.deltaX,
                event.deltaY,
            )

            if (result.skipReason === 'no-overflow' || result.skipReason === 'zero-delta') {
                onWheelDebug?.({
                    deltaX: event.deltaX,
                    deltaY: event.deltaY,
                    combinedDelta: result.combinedDelta,
                    scrollPositionBefore: result.scrollPositionBefore,
                    scrollPositionAfter: result.scrollPositionAfter,
                    prevented: result.prevented,
                    handled: result.handled,
                    skipReason: result.skipReason,
                })
                return
            }

            event.preventDefault()

            onWheelDebug?.({
                deltaX: event.deltaX,
                deltaY: event.deltaY,
                combinedDelta: result.combinedDelta,
                scrollPositionBefore: result.scrollPositionBefore,
                scrollPositionAfter: result.scrollPositionAfter,
                prevented: result.prevented,
                handled: result.handled,
                skipReason: result.skipReason,
            })
        }

        scrollEl.addEventListener('wheel', onWheel, { passive: false })

        return () => scrollEl.removeEventListener('wheel', onWheel)
    }, [direction, resolvedWheelToScroll, onWheelDebug])

    return (
        <div
            ref={setScrollRef}
            className={classNames(
                'bb-hidden-scroll',
                direction === 'horizontal'
                    ? 'bb-hidden-scroll--horizontal'
                    : 'bb-hidden-scroll--vertical',
                className,
            )}
        >
            <div
                className={classNames(
                    'bb-hidden-scroll__track',
                    direction === 'horizontal'
                        ? 'bb-hidden-scroll__track--horizontal'
                        : 'bb-hidden-scroll__track--vertical',
                    trackClassName,
                )}
            >
                {children}
            </div>
        </div>
    )
})

HiddenScroll.displayName = 'HiddenScroll'
