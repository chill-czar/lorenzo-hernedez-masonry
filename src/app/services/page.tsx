import Image from "next/image";

export const metadata = {
  title: "Our Masonry Services - Lorenzo Hernandez Masonry LLC",
  description: "Explore our comprehensive range of specialized masonry solutions including brick repairs, chimneys, steps, and foundation concrete.",
};

export default function ServicesPage() {
  return (
    <main className="flex-grow">
      {/* Hero Section */}
      <section className="bg-surface-container-lowest pt-20 pb-16 px-margin-mobile md:px-margin-desktop border-b border-surface-variant">
        <div className="max-w-[var(--spacing-container-max)] mx-auto text-center md:text-left">
          <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary mb-4">
            Our Masonry Services
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Delivering structural integrity and enduring aesthetic mastery across
            residential and commercial projects. Explore our comprehensive range
            of specialized masonry solutions.
          </p>
        </div>
      </section>

      {/* Services Bento Grid */}
      <section className="py-20 px-margin-mobile md:px-margin-desktop bg-background">
        <div className="max-w-[var(--spacing-container-max)] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {/* Featured Service: Brick Repairs */}
            <div className="lg:col-span-2 group flex flex-col bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 relative">
              <div className="h-64 sm:h-80 w-full relative overflow-hidden bg-surface-variant">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBe_G7DRSdxxDxVoJBTaiF01JkJb0echpOeAppXU-AYeVRnOisAGdwrAnCp6GKQiaZVQB9DPKec-SkgNSnIfjrXW1o2ayfJBZVblcStOV2-BZ7cw5reducUOVYjX-6x7nY7IEVknd3d5q6xnYRyn9qQsWTmnrnoz9JkRytYIFBR38frIHZYQUssALR-CcMkgmnVSpgOBOR8D5xNrkaTiRgwZT3aMPHhCu1n7BYe1SdPAEX4xH6W6n7Jl-2FONkj4XtyoKR8_ovN182-"
                  alt="Close-up of a mason expertly repairing a brick wall"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8 flex flex-col justify-center flex-grow border-t border-outline-variant">
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="material-symbols-outlined text-secondary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    architecture
                  </span>
                  <h2 className="font-headline-md text-headline-md text-primary">
                    Brick Repairs
                  </h2>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
                  Comprehensive restoration for damaged or deteriorating
                  brickwork. We address spalling, cracking, and structural
                  weaknesses, meticulously matching existing brick profiles and
                  mortar composition to ensure a seamless, enduring repair that
                  protects your property&apos;s integrity.
                </p>
              </div>
            </div>

            {/* Service: Brick Chimney Repairs */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group">
              <div className="w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-colors duration-300 text-on-surface-variant">
                <span className="material-symbols-outlined text-3xl">
                  fireplace
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
                Brick Chimney Repairs
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Restoring safety and structural soundness to aging or
                weather-damaged brick chimneys, preventing further deterioration
                and costly structural failures.
              </p>
            </div>

            {/* Service: Brick Steps Repairs */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group">
              <div className="w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-colors duration-300 text-on-surface-variant">
                <span className="material-symbols-outlined text-3xl">stairs</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
                Brick Steps Repairs
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Rebuilding and reinforcing damaged masonry steps to provide safe,
                stable, and visually appealing access to your property.
              </p>
            </div>

            {/* Service: Tuck Pointing & Repointing */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group lg:col-span-2">
              <div className="w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-colors duration-300 text-on-surface-variant">
                <span className="material-symbols-outlined text-3xl">
                  grid_view
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
                Brickstone Tuck Pointing & Repointing
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
                Precision extraction of degraded mortar joints followed by expert
                replacement. This critical maintenance process prevents water
                ingress, stops structural degradation, and revitalizes the
                historical aesthetic of solid brick walls.
              </p>
            </div>

            {/* Service: Foundation Concrete Repairs */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group">
              <div className="w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-colors duration-300 text-on-surface-variant">
                <span className="material-symbols-outlined text-3xl">
                  foundation
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
                Foundation Concrete Repairs
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Specialized concrete remediation to stabilize cracks, address
                spalling, and reinforce the foundational base of your structure
                against future settling.
              </p>
            </div>

            {/* Service: Hardscape Repairs */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group">
              <div className="w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-colors duration-300 text-on-surface-variant">
                <span className="material-symbols-outlined text-3xl">
                  landscape
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
                Hardscape Repairs
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Expert restoration of retaining walls, patios, and decorative
                stone features, returning functionality and beauty to your
                outdoor living environments.
              </p>
            </div>

            {/* Service: Sidewalk Repairs */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-8 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group">
              <div className="w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-colors duration-300 text-on-surface-variant">
                <span className="material-symbols-outlined text-3xl">
                  add_road
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
                Sidewalk Repairs
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Leveling, patching, and replacing damaged concrete sections to
                eliminate trip hazards and ensure a smooth, durable pedestrian
                walkway.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
