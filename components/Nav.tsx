import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { site } from "@/lib/site";

const items = [
  { href: "/#projects", label: "Projects" },
  { href: "/#writing", label: "Writing" },
  { href: "/#links", label: "Links" },
  { href: `mailto:${site.email}`, label: "Email" },
];

export function Nav() {
  return (
    <header className="nav">
      <Link href="/" className="nav-name">
        Alamedin Sabit
      </Link>
      <NavigationMenu aria-label="Main">
        <NavigationMenuList>
          {items.map((i) => (
            <NavigationMenuItem key={i.label}>
              <NavigationMenuLink href={i.href}>{i.label}</NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>
    </header>
  );
}
