import { useEffect, useRef } from "react";

// ─── Shared singleton observer ────────────────────────────────────────────────
// One IntersectionObserver for the whole app — far more performant than one
// per element, and guarantees consistent timing.

let sharedObserver = null;

function getObserver() {
    if (sharedObserver) return sharedObserver;

    sharedObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    sharedObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.07,
            rootMargin: "0px 0px -30px 0px",
        }
    );

    return sharedObserver;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useScrollReveal() {
    const ref = useRef(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        // Already in viewport on mount? Reveal immediately without observer.
        const rect = el.getBoundingClientRect();
        const inView =
            rect.top < window.innerHeight + 30 &&
            rect.bottom > 0;

        if (inView) {
            // Small timeout so the CSS transition still plays visually
            const t = setTimeout(() => el.classList.add("visible"), 60);
            return () => clearTimeout(t);
        }

        const observer = getObserver();
        observer.observe(el);

        return () => {
            observer.unobserve(el);
        };
    }, []);

    return ref;
}
