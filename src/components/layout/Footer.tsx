import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary-container dark:bg-inverse-surface border-t border-outline-variant dark:border-outline mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter px-margin-mobile md:px-margin-desktop py-stack-lg max-w-[var(--spacing-container-max)] mx-auto w-full">
        {/* Brand & Copyright */}
        <div className="flex flex-col gap-4">
          <span className="font-headline-sm text-headline-sm font-bold text-on-primary-container dark:text-inverse-on-surface">
            Hernandez Masonry
          </span>
          <p className="font-body-md text-body-md text-on-primary-container dark:text-surface-variant">
            © 2007 Lorenzo Hernandez Masonry LLC. All rights reserved.
          </p>
        </div>
        {/* Links Column 1 */}
        <div className="flex flex-col gap-3">
          <Link
            href="/"
            className="font-label-md text-label-md text-on-primary-container dark:text-surface-variant hover:text-white transition-colors hover:underline decoration-secondary dark:decoration-secondary-fixed focus:ring-2 focus:ring-secondary outline-none w-fit"
          >
            Home
          </Link>
          <Link
            href="/services"
            className="font-label-md text-label-md text-on-primary-container dark:text-surface-variant hover:text-white transition-colors hover:underline decoration-secondary dark:decoration-secondary-fixed focus:ring-2 focus:ring-secondary outline-none w-fit"
          >
            Services
          </Link>
          <Link
            href="/about"
            className="font-label-md text-label-md text-on-primary-container dark:text-surface-variant hover:text-white transition-colors hover:underline decoration-secondary dark:decoration-secondary-fixed focus:ring-2 focus:ring-secondary outline-none w-fit"
          >
            About Us
          </Link>
        </div>
        {/* Links Column 2 */}
        <div className="flex flex-col gap-3">
          <Link
            href="/service-areas"
            className="font-label-md text-label-md text-on-primary-container dark:text-surface-variant hover:text-white transition-colors hover:underline decoration-secondary dark:decoration-secondary-fixed focus:ring-2 focus:ring-secondary outline-none w-fit"
          >
            Service Areas
          </Link>
          <Link
            href="/contact"
            className="font-label-md text-label-md text-on-primary-container dark:text-surface-variant hover:text-white transition-colors hover:underline decoration-secondary dark:decoration-secondary-fixed focus:ring-2 focus:ring-secondary outline-none w-fit"
          >
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
