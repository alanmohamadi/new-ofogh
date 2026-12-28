
const range = (from: number, to: number) =>
    Array.from({ length: to - from + 1 }, (_, i) => from + i)

export function getPageNumbers(current: number, total: number, siblings = 1): (number | string)[] {
    const slots = siblings * 2 + 5

    if (total <= slots) return range(1, total)

    const left = Math.max(current - siblings, 1)
    const right = Math.min(current + siblings, total)
    const dotsLeft = left > 2
    const dotsRight = right < total - 1
    const edge = 3 + siblings * 2

    if (!dotsLeft && dotsRight) return [...range(1, edge), "...", total]
    if (dotsLeft && !dotsRight) return [1, "...", ...range(total - edge + 1, total)]

    return [1, "...", ...range(left, right), "...", total]
}