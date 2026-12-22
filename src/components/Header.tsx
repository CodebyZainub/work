import Link from "next/link";
import { profile } from "@/content/profile";
import { InstallButton } from "./InstallButton";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#projects", label: "Projects" },
  { href: "/#about", label: "About" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-ink">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-5 sm:gap-6 sm:px-8">
        <Link href="/" className="mr-auto font-display text-xl font-semibold">
          {profile.name}
        </Link>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="hidden text-muted transition-colors hover:text-paper sm:block"
          >
            {link.label}
          </Link>
        ))}
        <InstallButton />
        <Link
          href="/#contact"
          className="whitespace-nowrap rounded-md border border-amber px-3 sm:px-4 py-2 font-semibold text-amber transition-colors hover:bg-amber hover:text-ink"
        >
          Hire me
        </Link>
      </nav>
    </header>
  );
}
