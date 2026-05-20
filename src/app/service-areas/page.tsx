import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Service Areas - Lorenzo Hernandez Masonry LLC",
  description: "Crafting enduring masonry structures across the Triad, rooted in precision and local pride.",
};

export default function ServiceAreasPage() {
  return (
    <main className="flex-grow">
      {/* Hero Section */}
      <section className="relative bg-surface-container py-24 md:py-32 px-margin-mobile md:px-margin-desktop text-center border-b border-outline-variant">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-stack-md">
            Serving Our Local Communities
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Crafting enduring masonry structures across the Triad, rooted in
            precision and local pride.
          </p>
        </div>
      </section>

      {/* Service Areas Grid */}
      <section className="py-20 px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-stack-lg">
            <div>
              <h2 className="font-headline-md text-headline-md text-primary mb-stack-md">
                Areas We Serve
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Based in Lexington at 3034 US Hwy 64, we are proud to offer our
                premier masonry services throughout the Triad area. We
                understand the local architecture and weather patterns, allowing
                us to build structures that not only look beautiful but stand
                the test of time in our specific climate.
              </p>
            </div>
            <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant masonry-shadow">
              <ul className="space-y-4">
                <li className="flex items-center space-x-3">
                  <span className="w-2 h-2 bg-secondary flex-shrink-0 rounded-full"></span>
                  <span className="font-label-md text-label-md text-primary text-lg">
                    Lexington, NC
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="w-2 h-2 bg-secondary flex-shrink-0 rounded-full"></span>
                  <span className="font-label-md text-label-md text-primary text-lg">
                    Winston Salem, NC
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="w-2 h-2 bg-secondary flex-shrink-0 rounded-full"></span>
                  <span className="font-label-md text-label-md text-primary text-lg">
                    High Point, NC
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="w-2 h-2 bg-secondary flex-shrink-0 rounded-full"></span>
                  <span className="font-label-md text-label-md text-primary text-lg">
                    Kernersville, NC
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="w-2 h-2 bg-secondary flex-shrink-0 rounded-full"></span>
                  <span className="font-label-md text-label-md text-primary text-lg">
                    Lewisville, NC
                  </span>
                </li>
              </ul>
            </div>
          </div>
          {/* Image Content */}
          <div className="relative w-full h-[500px] rounded-xl overflow-hidden border border-outline-variant masonry-shadow">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhLMPxt2PAGE6Iiu8VrqtQi5i5X1X28Gu4P-16t25jk9pscy5k6iZ-2WY0QSR-Xun9icmi4l_vEAvN1Y5aeAdecIZmHjOMYMnyn07lb47idYIFDI9ctO3zWodJTLXem9efOm1w-C3Hy7rvruX0W_n44nX_eVaHD8Ul-Xfj_MFYdK1dHq9Lmo-WM5qBv6uCIv1EN-7C1FRXzTTCV6DK5T9HfkpxZtNj9hk9dVoWyMF9pr63Sgvajvv0m2WOKbOciCET_45tQfMDsMx7"
              alt="Well-maintained home foundation and sidewalk featuring precise masonry work"
              fill
              className="object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
              <p className="text-white font-label-md text-label-md tracking-wide">
                Quality Craftsmanship Across the Triad
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to action banner */}
      <section className="bg-primary-container text-on-primary-container py-16 px-margin-mobile md:px-margin-desktop mt-12">
        <div className="max-w-[var(--spacing-container-max)] mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8">
          <div>
            <h3 className="font-headline-sm text-headline-sm text-white mb-2">
              Ready to start your project?
            </h3>
            <p className="font-body-md text-body-md text-surface-variant">
              Contact us today to discuss your masonry needs in the Triad area.
            </p>
          </div>
          <Link
            href="/contact"
            className="bg-secondary text-white font-label-md text-label-md px-8 py-4 rounded-lg hover:bg-secondary-container hover:text-on-secondary-container transition-colors whitespace-nowrap"
          >
            Get a Free Estimate
          </Link>
        </div>
      </section>
    </main>
  );
}
