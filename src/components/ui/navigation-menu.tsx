import * as React from "react";
import * as Primitive from "@radix-ui/react-navigation-menu";

import { cn } from "@/lib/utils";

// Trimmed shadcn navigation menu: plain links only, no dropdown viewport.
const NavigationMenu = React.forwardRef<
    React.ElementRef<typeof Primitive.Root>,
    React.ComponentPropsWithoutRef<typeof Primitive.Root>
>(({ className, ...props }, ref) => (
    <Primitive.Root ref={ref} className={cn("relative flex max-w-max items-center justify-center", className)} {...props} />
));
NavigationMenu.displayName = Primitive.Root.displayName;

const NavigationMenuList = React.forwardRef<
    React.ElementRef<typeof Primitive.List>,
    React.ComponentPropsWithoutRef<typeof Primitive.List>
>(({ className, ...props }, ref) => (
    <Primitive.List ref={ref} className={cn("flex list-none items-center justify-center", className)} {...props} />
));
NavigationMenuList.displayName = Primitive.List.displayName;

const NavigationMenuItem = Primitive.Item;
const NavigationMenuLink = Primitive.Link;

export { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink };
