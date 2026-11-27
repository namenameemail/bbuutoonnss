import { applyAxisWheelScroll } from './wheelAxis'

function horizontalBox(scrollLeft: number, clientWidth: number, scrollWidth: number) {
    return { scrollLeft, clientWidth, scrollWidth } as HTMLElement
}

function verticalBox(scrollTop: number, clientHeight: number, scrollHeight: number) {
    return { scrollTop, clientHeight, scrollHeight } as HTMLElement
}

describe('applyAxisWheelScroll', () => {
    it('does not move an element without overflow', () => {
        const element = horizontalBox(0, 100, 100)

        const result = applyAxisWheelScroll(element, 'horizontal', 0, 30)

        expect(result.handled).toBe(false)
        expect(result.skipReason).toBe('no-overflow')
        expect(element.scrollLeft).toBe(0)
    })

    it('does not move past the edge', () => {
        const atEnd = horizontalBox(100, 100, 200)
        applyAxisWheelScroll(atEnd, 'horizontal', 0, 20)
        expect(atEnd.scrollLeft).toBe(100)

        const nearEnd = horizontalBox(90, 100, 200)
        applyAxisWheelScroll(nearEnd, 'horizontal', 0, 40)
        expect(nearEnd.scrollLeft).toBe(100)
    })

    it('moves scrollLeft or scrollTop in the middle', () => {
        const horizontal = horizontalBox(20, 100, 200)
        applyAxisWheelScroll(horizontal, 'horizontal', 0, 15)
        expect(horizontal.scrollLeft).toBe(35)

        const vertical = verticalBox(20, 100, 200)
        applyAxisWheelScroll(vertical, 'vertical', 0, 15)
        expect(vertical.scrollTop).toBe(35)
    })
})
