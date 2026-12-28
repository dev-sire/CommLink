"use client";

import { useEffect, useRef } from "react";

export const ScrollProgress = () => {
    const barRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const update = () => {
            const el = document.documentElement;
            const max = el.scrollHeight - el.clientHeight;
            const p = max > 0 ? el.scrollTop / max : 0;
            if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
        };
        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, []);

    return (
        <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]">
            <div
                ref={barRef}
                className="h-full origin-left scale-x-0 bg-gradient-to-r from-[#36c5f0] via-[#2eb67d] to-[#e01e5a]"
            />
        </div>
    );
};