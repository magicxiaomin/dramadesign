import Link from "next/link";
import { BookOpen, Compass, Home, Search } from "lucide-react";

const items = [
  { href: "/variant-b", label: "Home", icon: Home },
  { href: "/variant-b/browse", label: "Genre", icon: Compass },
  { href: "/variant-b/search", label: "Search", icon: Search },
  { href: "/variant-b/pass", label: "Pass", icon: BookOpen },
];

export function VariantBottomNav({ active }: { active: string }) {
  return (
    <nav className="b-bottom-nav" aria-label="Prototype B primary navigation">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <Link key={item.href} className={`b-bottom-item ${active === item.label ? "active" : ""}`} href={item.href}>
            <Icon size={19} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
