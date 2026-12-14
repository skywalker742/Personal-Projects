import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { href: "/playground", label: "Playground" },
  { href: "/lessons", label: "Lessons" },
  { href: "/practice", label: "Practice" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-paper-2">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <Link href="/" className="font-semibold tracking-tight">
          Gregg<span className="text-accent"> Simplified</span>
        </Link>
        <nav aria-label="Main" className="flex flex-1 gap-4 text-sm">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-ink-soft hover:text-ink">
              {n.label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
