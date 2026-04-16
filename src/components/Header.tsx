import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[rgba(30,31,35,0.7)] backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-11 w-11 overflow-hidden rounded-full border border-sky-400/80 bg-[#1f2229]">
            <Image
              src="/sponnect-logo.png"
              alt="Sponnect Exploration logo"
              fill
              sizes="44px"
              className="object-contain"
            />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold tracking-wide text-slate-100">
              Sponnect Exploration
            </p>
            <p className="text-xs text-slate-400">
              Curated journeys. Connected stories.
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-200 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative transition-colors hover:text-sky-400"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-1 h-px scale-x-0 bg-gradient-to-r from-sky-500 to-cyan-400 transition-transform duration-200 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="hidden rounded-full bg-[#3b82f6] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-sky-500/40 transition hover:-translate-y-0.5 hover:bg-[#2563eb] md:inline-flex"
        >
          Plan a Trip
        </Link>
      </div>
    </header>
  );
}


