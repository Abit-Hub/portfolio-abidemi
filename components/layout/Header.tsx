import Link from "next/link";

const nav = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Speaking", href: "/#speaking" },
  { label: "Writing", href: "/#writing" },
  { label: "Contact", href: "/#contact" },
];

export default function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-line bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Abidemi<span className="text-accent">.</span>
        </Link>
        <nav aria-label="Main">
          <ul className="flex gap-5 text-sm text-muted">
            {nav.map((item) => (
              <li key={item.href} className={item.label === "About" || item.label === "Writing" ? "hidden sm:block" : ""}>
                <a href={item.href} className="transition-colors hover:text-foreground">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
