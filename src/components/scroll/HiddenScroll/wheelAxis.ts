export type WheelScrollDirection = 'horizontal' | 'vertical'

export const SCROLL_EDGE_EPSILON = 1
export const EDGE_NOISE_THRESHOLD = 12

export type WheelSkipReason = 'no-overflow' | 'at-edge' | 'edge-noise' | 'zero-delta'

export interface WheelApplyResult {
    combinedDelta: number
    scrollPositionBefore: number
    scrollPositionAfter: number
    prevented: boolean
    handled: boolean
    skipReason?: WheelSkipReason
}

function getScrollMetrics(element: HTMLElement, direction: WheelScrollDirection): {
    scrollPosition: number
    maxScroll: number
    hasOverflow: boolean
} {
    if (direction === 'horizontal') {
        return {
            scrollPosition: element.scrollLeft,
            maxScroll: element.scrollWidth - element.clientWidth,
            hasOverflow: element.scrollWidth > element.clientWidth,
        }
    }

    return {
        scrollPosition: element.scrollTop,
        maxScroll: element.scrollHeight - element.clientHeight,
        hasOverflow: element.scrollHeight > element.clientHeight,
    }
}

function setScrollPosition(
    element: HTMLElement,
    direction: WheelScrollDirection,
    value: number,
): void {
    if (direction === 'horizontal') {
        element.scrollLeft = value
        return
    }

    element.scrollTop = value
}

function isAtStart(scrollPosition: number): boolean {
    return scrollPosition <= SCROLL_EDGE_EPSILON
}

function isAtEnd(scrollPosition: number, maxScroll: number): boolean {
    return scrollPosition >= maxScroll - SCROLL_EDGE_EPSILON
}

function isPushingIntoWall(
    scrollPosition: number,
    maxScroll: number,
    delta: number,
): boolean {
    if (delta > 0) {
        return isAtEnd(scrollPosition, maxScroll)
    }

    if (delta < 0) {
        return isAtStart(scrollPosition)
    }

    return false
}

function isEdgeNoise(
    scrollPosition: number,
    maxScroll: number,
    delta: number,
    deltaX: number,
    deltaY: number,
): boolean {
    if (Math.abs(delta) >= EDGE_NOISE_THRESHOLD) {
        return false
    }

    if (Math.abs(deltaX) <= Math.abs(deltaY)) {
        return false
    }

    if (isAtEnd(scrollPosition, maxScroll) && delta < 0) {
        return true
    }

    if (isAtStart(scrollPosition) && delta > 0) {
        return true
    }

    return false
}

export function applyAxisWheelScroll(
    element: HTMLElement,
    direction: WheelScrollDirection,
    deltaX: number,
    deltaY: number,
): WheelApplyResult {
    const { scrollPosition, maxScroll, hasOverflow } = getScrollMetrics(element, direction)
    const combinedDelta = deltaX + deltaY

    if (!hasOverflow) {
        return {
            combinedDelta,
            scrollPositionBefore: scrollPosition,
            scrollPositionAfter: scrollPosition,
            prevented: false,
            handled: false,
            skipReason: 'no-overflow',
        }
    }

    if (combinedDelta === 0) {
        return {
            combinedDelta,
            scrollPositionBefore: scrollPosition,
            scrollPositionAfter: scrollPosition,
            prevented: false,
            handled: false,
            skipReason: 'zero-delta',
        }
    }

    if (isPushingIntoWall(scrollPosition, maxScroll, combinedDelta)) {
        return {
            combinedDelta,
            scrollPositionBefore: scrollPosition,
            scrollPositionAfter: scrollPosition,
            prevented: true,
            handled: false,
            skipReason: 'at-edge',
        }
    }

    if (isEdgeNoise(scrollPosition, maxScroll, combinedDelta, deltaX, deltaY)) {
        return {
            combinedDelta,
            scrollPositionBefore: scrollPosition,
            scrollPositionAfter: scrollPosition,
            prevented: true,
            handled: false,
            skipReason: 'edge-noise',
        }
    }

    const nextScrollPosition = Math.max(
        0,
        Math.min(maxScroll, scrollPosition + combinedDelta),
    )

    setScrollPosition(element, direction, nextScrollPosition)

    return {
        combinedDelta,
        scrollPositionBefore: scrollPosition,
        scrollPositionAfter: nextScrollPosition,
        prevented: true,
        handled: true,
    }
}
