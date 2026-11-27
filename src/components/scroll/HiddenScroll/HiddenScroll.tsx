import * as React from 'react'
import classNames from 'classnames'
import { applyAxisWheelScroll } from './wheelAxis'
import './HiddenScroll.css'

export type HiddenScrollDirection = 'horizontal' | 'vertical'

export interface HiddenScrollProps {
    direction?: HiddenScrollDirection
    className?: string
    trackClassName?: string
    wheelToScroll?: boolean
    children: React.ReactNode
}

export const HiddenScroll = React.forwardRef<HTMLDivElement, HiddenScrollProps>(({
    direction = 'horizontal',
    className,
    trackClassName,
    wheelToScroll,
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
                return
            }

            event.preventDefault()
        }

        scrollEl.addEventListener('wheel', onWheel, { passive: false })

        return () => scrollEl.removeEventListener('wheel', onWheel)
    }, [direction, resolvedWheelToScroll])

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
