import { clampNumber, scaleNumberDragDelta } from './numberDrag'

describe('clampNumber', () => {
    it('keeps a number inside min and max', () => {
        expect(clampNumber(5, 0, 10)).toBe(5)
        expect(clampNumber(-2, 0, 10)).toBe(0)
        expect(clampNumber(12, 0, 10)).toBe(10)
    })

    it('returns the number when there are no bounds', () => {
        expect(clampNumber(7)).toBe(7)
    })
})

describe('scaleNumberDragDelta', () => {
    it('divides the delta by the step', () => {
        expect(scaleNumberDragDelta(10, 4)).toBe(2)
    })

    it('returns the delta for step 1 and for a non-finite delta', () => {
        expect(scaleNumberDragDelta(10, 1)).toBe(10)
        expect(scaleNumberDragDelta(10)).toBe(10)
        expect(scaleNumberDragDelta(Number.NaN, 4)).toBeNaN()
    })
})
