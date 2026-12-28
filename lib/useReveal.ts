import { useEffect, useRef } from "react";

export function useSellersReveal<T extends HTMLElement>() {
    const ref = useRef<T>(null)
    useEffect(() => {
        const el = ref.current
        if (!el) return
        if (typeof IntersectionObserver === "undefined") { el.dataset.in = "true"; return }
        const io = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) { el.dataset.in = "true"; io.disconnect() } },
            { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
        )
        io.observe(el)
        return () => io.disconnect()
    }, [])
    return ref
}