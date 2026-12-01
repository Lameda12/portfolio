// Source: ui.shadcn.com/r/styles/new-york-v4/navigation-menu.json
// Re-skinned against style.md: plain text links, no pill/background/radius,
// hover and the current page turn signal red. Only the parts this site uses
// are kept (Root, List, Item, Link); there are no dropdowns, so the viewport,
// trigger and content parts were removed along with lucide.
import * as React from "react";
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui";
import { cn } from "@/lib/utils";

function NavigationMenu({ className, children, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Root>) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      className={cn("relative flex items-center", className)}
      {...props}
    >
      {children}
    </NavigationMenuPrimitive.Root>
  );
}

function NavigationMenuList({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn("flex list-none flex-wrap items-center gap-x-6 gap-y-1 sm:gap-x-8", className)}
      {...props}
    />
  );
}

function NavigationMenuItem({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  return <NavigationMenuPrimitive.Item data-slot="navigation-menu-item" className={cn("relative", className)} {...props} />;
}

function NavigationMenuLink({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "text-[15px] text-ink outline-none transition-colors hover:text-signal focus-visible:text-signal focus-visible:underline data-[active=true]:text-signal",
        className,
      )}
      {...props}
    />
  );
}

export { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink };
