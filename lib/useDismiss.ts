import { useEffect, type RefObject } from "react"

export function useDismiss(
    ref: RefObject<HTMLElement | null>,
    open: boolean,
    onDismiss: () => void
) {
    useEffect(() => {
        if (!open) return

        const handlePointer = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) onDismiss()
        }
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onDismiss()
        }

        document.addEventListener("mousedown", handlePointer)
        document.addEventListener("keydown", handleKey)
        return () => {
            document.removeEventListener("mousedown", handlePointer)
            document.removeEventListener("keydown", handleKey)
        }
    }, [ref, open, onDismiss])
}