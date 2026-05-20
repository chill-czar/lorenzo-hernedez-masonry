"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About Us", href: "/about" },
    { name: "Service Areas", href: "/service-areas" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="bg-surface dark:bg-inverse-surface border-b border-outline-variant dark:border-outline shadow-sm dark:shadow-none sticky top-0 z-50 w-full transition-all duration-300">
      <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-[var(--spacing-container-max)] mx-auto">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-secondary rounded-lg p-1"
        >
          <div className="font-headline-sm text-headline-sm font-bold text-primary dark:text-inverse-primary tracking-tight">
            Hernandez Masonry
          </div>
        </Link>
        {/* Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-gutter">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={
                  isActive
                    ? "font-label-md text-label-md text-secondary dark:text-secondary-fixed border-b-2 border-secondary dark:border-secondary-fixed pb-1 px-3 py-2"
                    : "font-label-md text-label-md text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-inverse-primary transition-colors hover:bg-surface-container-low dark:hover:bg-surface-container-highest px-3 py-2 rounded"
                }
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
        {/* Trailing Action */}
        <button className="hidden md:inline-flex items-center justify-center font-label-md text-label-md font-semibold bg-secondary text-on-secondary px-6 py-3 rounded-lg hover:bg-on-secondary-fixed-variant transition-colors shadow-sm focus:ring-2 focus:ring-secondary focus:outline-none">
          Request Quote
        </button>
        {/* Mobile Menu Toggle */}
        <button className="md:hidden p-2 text-on-surface-variant">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </div>
    </header>
  );
}
