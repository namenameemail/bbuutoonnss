export enum NumberDragDirection {
    x = 'x',
    y = 'y',
    nx = 'nx',
    ny = 'ny',
}

export const getNumberDragDelta = {
    [NumberDragDirection.x]: (x: number, _y: number) => x,
    [NumberDragDirection.y]: (_x: number, y: number) => y,
    [NumberDragDirection.nx]: (x: number, _y: number) => -x,
    [NumberDragDirection.ny]: (_x: number, y: number) => -y,
}

export function clampNumber(value: number, min?: number, max?: number): number {
    let next = value

    if (min !== undefined) {
        next = Math.max(min, next)
    }

    if (max !== undefined) {
        next = Math.min(max, next)
    }

    return next
}

export function scaleNumberDragDelta(delta: number, pixelsPerStep = 1): number {
    if (!Number.isFinite(delta) || pixelsPerStep <= 1) {
        return delta
    }

    return Math.trunc(delta / pixelsPerStep)
}
