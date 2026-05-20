import Image from "next/image";

export const metadata = {
  title: "About Us - Lorenzo Hernandez Masonry LLC",
  description: "Learn about the legacy of craftsmanship, our mission, and our 15+ years of dedicated service in North Carolina.",
};

export default function AboutPage() {
  return (
    <main className="flex-grow">
      {/* Hero Section */}
      <section className="relative bg-surface-container-lowest py-24 md:py-32 overflow-hidden border-b border-outline-variant">
        <div className="max-w-[var(--spacing-container-max)] mx-auto px-margin-mobile md:px-margin-desktop relative z-10 text-center">
          <span className="inline-block px-4 py-1.5 bg-surface-container-low text-on-surface-variant font-label-md text-label-md rounded mb-stack-md border border-outline-variant uppercase tracking-wider">
            Our Story
          </span>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-stack-md max-w-4xl mx-auto">
            A Legacy of Craftsmanship
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Building enduring structures and relationships since 2007, rooted in
            tradition and precision.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-[var(--spacing-container-max)] mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            {/* Text Content */}
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-stack-lg">
              <div>
                <h2 className="font-headline-md text-headline-md text-primary mb-stack-md">
                  Craftsmanship Since 2007
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-4">
                  Founded by Lorenzo Hernandez, our company began with a simple
                  but profound commitment: to provide the highest quality
                  masonry repair and construction services in North Carolina.
                  What started as a modest operation has grown into a trusted
                  name, built block by block, brick by brick, on a foundation of
                  unyielding integrity.
                </p>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  We believe that true craftsmanship is not just about laying
                  stone; it&apos;s about understanding the materials, respecting the
                  architectural context, and ensuring that every structure we
                  touch stands the test of time.
                </p>
              </div>

              {/* Core Values List */}
              <div className="bg-surface-container-lowest p-8 border border-outline-variant rounded shadow-sm">
                <h3 className="font-headline-sm text-headline-sm text-primary mb-stack-md">
                  Our Mission
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant italic border-l-4 border-secondary pl-4 py-2">
                  &quot;To preserve and construct with unparalleled precision,
                  providing the best masonry repair services in North Carolina
                  while honoring the timeless tradition of the trade.&quot;
                </p>
                <ul className="mt-stack-md space-y-3">
                  <li className="flex items-start">
                    <span className="w-2 h-2 mt-2 mr-3 bg-secondary shrink-0 rounded-full"></span>
                    <span className="font-body-md text-body-md text-on-surface-variant">
                      Unwavering dedication to structural integrity.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 mt-2 mr-3 bg-secondary shrink-0 rounded-full"></span>
                    <span className="font-body-md text-body-md text-on-surface-variant">
                      Mastery of both traditional and modern techniques.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 mt-2 mr-3 bg-secondary shrink-0 rounded-full"></span>
                    <span className="font-body-md text-body-md text-on-surface-variant">
                      Personalized service directly overseen by Lorenzo Hernandez.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Image Content */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="relative group">
                <div className="absolute inset-0 bg-surface-container-highest transform translate-x-4 translate-y-4 rounded -z-10"></div>
                <div className="relative w-full h-[500px]">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwu6DkLEDcBCz9OSHA-_yFL5A2ovMDQjRddhRFhZMOSjTPWUe2iAmamRXctSicFbsJfUyygd2-sy4I3tkxa-DO52OavoRxjtfpV7z6T-alIRr9bXB2iJh_0BziKC5wd1bTZ83BpL12oSK1P4-bWwYm1j8NNO1AcSekuzxozu9d7_jdKD3feAzu0FAjIPuYcgwN4tzoZTaXYYMxKqE2M7tBOFf7sK_eeYR3Y_Rvr_JZsgLvlVV-a36anWecVT7kK_KAP-RPQTmMvhoB"
                    alt="Masonry tools arranged neatly on a wooden workbench"
                    fill
                    className="object-cover rounded border border-outline-variant shadow-sm transition-transform duration-500 group-hover:-translate-y-1 group-hover:-translate-x-1"
                  />
                </div>
                {/* Floating Contact Chip */}
                <div className="absolute bottom-6 left-6 bg-surface-container-lowest/90 backdrop-blur-sm border border-outline-variant p-4 rounded shadow-sm flex items-center gap-4">
                  <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center shrink-0 border border-outline-variant">
                    <span
                      className="material-symbols-outlined text-secondary"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      person
                    </span>
                  </div>
                  <div>
                    <p className="font-caption text-caption text-on-surface-variant uppercase tracking-wider">
                      Direct Contact
                    </p>
                    <p className="font-label-md text-label-md text-primary">
                      Lorenzo Hernandez
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
