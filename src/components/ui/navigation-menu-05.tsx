"use client";

import { useEffect, useState } from "react";
import { BookOpen, HelpCircle, Home, LayoutGrid } from "lucide-react";

import { cn } from "@/lib/utils";
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
} from "@/components/ui/navigation-menu";

const items = [
    { title: "Home", id: "top", icon: Home },
    { title: "Features", id: "features", icon: LayoutGrid },
    { title: "Get started", id: "get-started", icon: BookOpen },
    { title: "FAQ", id: "faq", icon: HelpCircle },
];

export default function NavigationMenuWithActiveItem({ className }: { className?: string }) {
    const [active, setActive] = useState("top");

    // The active item is the last section whose top has passed under the navbar.
    useEffect(() => {
        const update = () => {
            const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
            const passed = items.filter(({ id }) => {
                const el = document.getElementById(id);
                return el && el.getBoundingClientRect().top <= 120;
            });
            setActive(atEnd ? "faq" : passed.at(-1)?.id ?? "top");
        };
        update();
        // Capture phase, so it also works if the page scrolls inside a container.
        window.addEventListener("scroll", update, { capture: true, passive: true });
        return () => window.removeEventListener("scroll", update, { capture: true });
    }, []);

    return (
        <NavigationMenu className={className}>
            <NavigationMenuList className="space-x-7">
                {items.map(({ title, id, icon: Icon }) => (
                    <NavigationMenuItem key={id}>
                        <NavigationMenuLink
                            active={active === id}
                            href={`#${id}`}
                            className={cn(
                                "relative inline-flex h-9 items-center gap-2 px-0.5 text-sm font-medium text-[#c9d4f5] hover:text-white",
                                "before:absolute before:inset-x-0 before:bottom-0 before:h-[2px] before:scale-x-0 before:bg-white before:transition-transform",
                                "hover:before:scale-x-100 data-[active]:text-white data-[active]:before:scale-x-100",
                                "focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300"
                            )}
                        >
                            <Icon className="size-4 shrink-0" />
                            {title}
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                ))}
            </NavigationMenuList>
        </NavigationMenu>
    );
}
