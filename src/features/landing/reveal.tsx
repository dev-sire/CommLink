"use client";

import { CSSProperties, ElementType, ReactNode, useEffect, useRef } from "react";

import { cn } from "@/lib/utils";
import styles from "./landing.module.css";

export const Reveal = ({
    children,
    className,
    delay = 0,
    as,
}: {
    children: ReactNode;
    className?: string;
    delay?: number;
    as?: ElementType;
}) => {
    const Tag = (as ?? "div") as ElementType;
    const ref = useRef<HTMLElement | null>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            el.classList.add(styles.in);
            return;
        }
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add(styles.in);
                        io.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -48px 0px" }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <Tag
            ref={ref}
            className={cn(styles.reveal, className)}
            style={{ "--rd": `${delay}s` } as CSSProperties}
        >
            {children}
        </Tag>
    );
};