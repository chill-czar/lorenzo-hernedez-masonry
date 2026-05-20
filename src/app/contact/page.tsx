
export const metadata = {
  title: "Contact Us - Lorenzo Hernandez Masonry LLC",
  description: "Get in touch with us for your masonry needs. We serve Lexington, NC and the surrounding Triad Area.",
};

export default function ContactPage() {
  return (
    <main className="flex-grow">
      {/* Hero Section */}
      <section className="bg-surface-container-low py-[100px] border-b border-outline-variant relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(#747878 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        ></div>
        <div className="max-w-[var(--spacing-container-max)] mx-auto px-margin-mobile md:px-margin-desktop relative z-10 text-center">
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-stack-md">
            Get in Touch
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            We are ready to bring your masonry vision to life. Contact us today
            for a free estimate.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-[80px] max-w-[var(--spacing-container-max)] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {/* Phone */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-8 masonry-shadow hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)] transition-shadow duration-300 flex flex-col items-start group">
            <div className="bg-surface-container-low p-4 rounded-full mb-6 group-hover:bg-secondary/10 transition-colors">
              <span
                className="material-symbols-outlined text-secondary text-3xl"
                style={{ fontVariationSettings: "'FILL' 0" }}
              >
                call
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-stack-sm">
              Phone
            </h3>
            <div className="font-body-md text-body-md text-on-surface-variant space-y-2">
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-outline text-sm">
                  phone
                </span>{" "}
                +1 336-762-2193
              </p>
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-outline text-sm">
                  smartphone
                </span>{" "}
                336-862-2193 (Mobile)
              </p>
            </div>
          </div>

          {/* Email & Location */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-8 masonry-shadow hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)] transition-shadow duration-300 flex flex-col items-start group">
            <div className="bg-surface-container-low p-4 rounded-full mb-6 group-hover:bg-secondary/10 transition-colors">
              <span
                className="material-symbols-outlined text-secondary text-3xl"
                style={{ fontVariationSettings: "'FILL' 0" }}
              >
                mail
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-stack-sm">
              Email & Address
            </h3>
            <div className="font-body-md text-body-md text-on-surface-variant space-y-4">
              <div>
                <a
                  className="hover:text-secondary transition-colors break-all"
                  href="mailto:lorenzohmasonry@yahoo.com"
                >
                  lorenzohmasonry@yahoo.com
                </a>
              </div>
              <div className="pt-4 border-t border-outline-variant">
                <span className="block font-label-md text-label-md text-primary mb-1">
                  Headquarters
                </span>
                <p>
                  3034 US Hwy 64
                  <br />
                  Lexington, NC 27292
                </p>
              </div>
            </div>
          </div>

          {/* Hours & Payment */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-8 masonry-shadow hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)] transition-shadow duration-300 flex flex-col items-start group">
            <div className="bg-surface-container-low p-4 rounded-full mb-6 group-hover:bg-secondary/10 transition-colors">
              <span
                className="material-symbols-outlined text-secondary text-3xl"
                style={{ fontVariationSettings: "'FILL' 0" }}
              >
                schedule
              </span>
            </div>
            <h3 className="font-headline-sm text-headline-sm text-primary mb-stack-sm">
              Business Details
            </h3>
            <div className="font-body-md text-body-md text-on-surface-variant space-y-4 w-full">
              <div>
                <span className="block font-label-md text-label-md text-primary mb-2">
                  Operating Hours
                </span>
                <ul className="space-y-1">
                  <li className="flex justify-between">
                    <span>Mon - Fri</span> <span>08:00 - 21:00</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Saturday</span> <span>08:00 - 21:00</span>
                  </li>
                  <li className="flex justify-between text-outline">
                    <span>Sunday</span> <span>Closed</span>
                  </li>
                </ul>
              </div>
              <div className="pt-4 border-t border-outline-variant">
                <span className="block font-label-md text-label-md text-primary mb-2">
                  Payment Methods
                </span>
                <div className="inline-flex items-center gap-2 bg-surface-container-high px-3 py-1 rounded font-caption text-caption text-primary">
                  <span
                    className="material-symbols-outlined text-sm"
                    style={{ fontVariationSettings: "'FILL' 0" }}
                  >
                    payments
                  </span>
                  Check
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-[80px] bg-primary text-on-primary rounded-xl p-10 flex flex-col md:flex-row items-center justify-between shadow-[0_20px_40px_rgba(0,0,0,0.1)] relative overflow-hidden">
          <div className="absolute right-0 top-0 w-64 h-64 bg-secondary rounded-full blur-[100px] opacity-20 -mr-32 -mt-32"></div>
          <div className="mb-8 md:mb-0 relative z-10">
            <h2 className="font-headline-md text-headline-md mb-stack-sm text-surface-container-lowest">
              Ready to start your project?
            </h2>
            <p className="font-body-lg text-body-lg text-surface-variant max-w-lg">
              Contact us via phone or email to schedule your free, no-obligation
              estimate for your next masonry endeavor.
            </p>
          </div>
          <div className="flex gap-4 relative z-10 w-full md:w-auto">
            <a
              href="tel:3368622193"
              className="bg-secondary text-on-secondary font-label-md text-label-md px-8 py-4 rounded hover:bg-on-secondary-fixed-variant transition-colors text-center w-full md:w-auto"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
