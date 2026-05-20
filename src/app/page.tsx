import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex-grow">
      {/* Hero Section */}
      <section className="relative w-full min-h-[80vh] flex items-center justify-start overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAuceNM2fveD35KsVpytT693c4l1Nfx-r7ISMufLIl56u0vjtty2NeZOpSzBLI4VyJMYyTRfJ5VUFe5jkWWUwfFKKQ3R9sFMXbqtWCszwI8xuRHDZb3Oj1D8SB-mqPT0aETm1pyw-zcrDX8kWKd_YjyAw7tA2wZecKzto76RhR2SoHut6czkRmBDDdVPsNbdzvAuFzWExbYuLevgkYxT1ptP5s2qj7CZ4an2sDMAuewDIBY7NJBbQIQ79hqejH3_hsPBdmo5mdc9_JH')",
          }}
        ></div>
        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-10 hero-gradient"></div>
        <div className="relative z-20 w-full max-w-[var(--spacing-container-max)] mx-auto px-margin-mobile md:px-margin-desktop py-20">
          <div className="max-w-2xl">
            <span className="inline-block py-1 px-3 rounded bg-surface-container-lowest/10 backdrop-blur-sm border border-outline-variant/30 text-surface-container-lowest font-label-md text-label-md mb-6 uppercase tracking-wider">
              Lexington, NC
            </span>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-surface-container-lowest mb-6 drop-shadow-md">
              Expert Masonry Craftsmanship Since 2007
            </h1>
            <p className="font-body-lg text-body-lg text-surface-variant mb-10 max-w-xl">
              Delivering structural integrity and timeless aesthetics through
              premier brick, stone, and hardscape repairs. We build to endure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-8 py-4 bg-secondary text-on-secondary font-label-md text-label-md rounded hover:bg-on-secondary-fixed-variant transition-all shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary focus:ring-secondary active:scale-[0.98]"
              >
                View Our Services
                <span
                  className="material-symbols-outlined ml-2 text-xl"
                  style={{ fontVariationSettings: "'FILL' 0" }}
                >
                  arrow_forward
                </span>
              </Link>
              <Link
                href="#about"
                className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-surface-container-lowest text-surface-container-lowest font-label-md text-label-md rounded hover:bg-surface-container-lowest/10 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-primary focus:ring-surface-container-lowest active:scale-[0.98]"
              >
                Our Legacy
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Our Expertise (Bento Grid) */}
      <section
        id="services"
        className="py-20 md:py-32 px-margin-mobile md:px-margin-desktop bg-surface max-w-[var(--spacing-container-max)] mx-auto"
      >
        <div className="mb-16 md:mb-24 text-center max-w-3xl mx-auto">
          <h2 className="font-headline-md text-headline-md text-primary mb-4">
            Our Expertise
          </h2>
          <div className="h-1 w-20 bg-secondary mx-auto mb-6 rounded-full"></div>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Mastery in every joint. We specialize in restorative masonry and
            architectural enhancements that elevate property value and longevity.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter auto-rows-[minmax(300px,auto)]">
          {/* Brick Repairs (Large Card) */}
          <div className="md:col-span-8 group relative overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest masonry-shadow transition-all duration-300 hover:shadow-xl">
            <div className="absolute inset-0 z-0">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjgR7_TSzuusmr7m8CU2Mfy4iXBAaqi8AITW5oSwpQGH537PO_xRABCj9mhqtxkZEXZzWcW4us9G0XDKrgzUNRAGb30hYP8JGeo2sIhFQuQPQZdMqurkV5iw11eejzYiMPwLI0IkGeJpBT8KvLjdd4aZYWUMbB4_yrIwmW9O90hmTS0EKoJKKVHEXZpDWLDQl_uBXQPqOOlnQs18CBf4PUQK8_9Bjg4ve160ZWXNDYdOCcFojvBpKv-dyhRBI6MNABjR7YL4N_ebpU"
                alt="Detail shot of a mason repairing a red brick wall."
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent"></div>
            </div>
            <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded bg-secondary text-on-secondary">
                  <span
                    className="material-symbols-outlined text-2xl"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    architecture
                  </span>
                </span>
                <span className="font-label-md text-label-md text-secondary-fixed uppercase tracking-widest bg-primary/50 px-3 py-1 rounded backdrop-blur-sm">
                  Structural
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md text-surface-container-lowest mb-3">
                Brick Repairs & Restoration
              </h3>
              <p className="font-body-md text-body-md text-surface-variant max-w-xl">
                Precision tuckpointing, spalling correction, and structural
                brick replacement to restore the integrity and beauty of aging
                facades.
              </p>
            </div>
          </div>
          {/* Chimney Repairs (Small Card 1) */}
          <div className="md:col-span-4 group relative overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest masonry-shadow transition-all duration-300 hover:shadow-xl p-8 flex flex-col justify-between">
            <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center mb-6 text-secondary border border-outline-variant group-hover:bg-secondary group-hover:text-on-secondary transition-colors duration-300">
              <span
                className="material-symbols-outlined text-3xl"
                style={{ fontVariationSettings: "'FILL' 0" }}
              >
                fireplace
              </span>
            </div>
            <div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
                Chimney Repairs
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                Comprehensive chimney rebuilds, crown repair, and flue liner
                restoration ensuring safety and draft efficiency.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center text-secondary font-label-md text-label-md group-hover:underline decoration-2 underline-offset-4"
            >
              Learn More{" "}
              <span className="material-symbols-outlined ml-1 text-sm">
                arrow_forward
              </span>
            </Link>
          </div>
          {/* Hardscapes (Small Card 2) */}
          <div className="md:col-span-5 group relative overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest masonry-shadow transition-all duration-300 hover:shadow-xl p-8 flex flex-col justify-between">
            <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center mb-6 text-secondary border border-outline-variant group-hover:bg-secondary group-hover:text-on-secondary transition-colors duration-300">
              <span
                className="material-symbols-outlined text-3xl"
                style={{ fontVariationSettings: "'FILL' 0" }}
              >
                deck
              </span>
            </div>
            <div>
              <h3 className="font-headline-sm text-headline-sm text-primary mb-3">
                Premium Hardscapes
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                Custom stone patios, retaining walls, and elegant walkways
                designed to integrate seamlessly with your landscape.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto">
              <span className="px-3 py-1 bg-surface-container-low border border-outline-variant rounded font-label-md text-caption text-primary">
                Natural Stone
              </span>
              <span className="px-3 py-1 bg-surface-container-low border border-outline-variant rounded font-label-md text-caption text-primary">
                Pavers
              </span>
            </div>
          </div>
          {/* Feature Image (Filler for Grid) */}
          <div className="md:col-span-7 rounded-xl overflow-hidden border border-outline-variant masonry-shadow relative min-h-[300px]">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxIDHWQ1i1b6G1_AVsUEPGsGdfWS_1-9SzQKffErY-jlRZ4m360sW_5uCl7xCskIXnx4fO23z7M7qAE0-Ggfdxb_rLUDuzunihqAPU-8oZRRmm8eHOCU0AQt68Kq5Lpzx-144cv1mjAOiY_625YmUPAMscxJos339llXgMWq0q30zOtizjDfWkGpBPB4bg-kurYekzsyzKlzFQMUUpvAbwuzgFgqc0UYpqgsGiwiq8Y2MGE4y3B5k8Zai5xxhACtTzq35qlutYF7oN"
              alt="Beautifully constructed curved stone retaining wall"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Trust / Why Choose Us Section */}
      <section
        id="about"
        className="py-20 md:py-32 bg-surface-bright relative overflow-hidden"
      >
        {/* Decorative Background Element */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-surface-container-lowest hidden lg:block -skew-x-12 transform origin-top-right border-l border-outline-variant"></div>
        <div className="max-w-[var(--spacing-container-max)] mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            {/* Text Content */}
            <div className="w-full lg:w-1/2 order-2 lg:order-1">
              <span className="font-label-md text-label-md text-secondary uppercase tracking-widest mb-4 block">
                Why Choose Us
              </span>
              <h2 className="font-headline-md text-headline-md text-primary mb-6">
                Deep Roots. Solid Foundations.
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
                Based in Lexington, NC, Lorenzo Hernandez Masonry brings over a
                decade and a half of dedicated expertise to every project. We
                don&apos;t just lay brick; we build trust through unwavering
                commitment to structural integrity and architectural beauty.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-start">
                  <span className="w-3 h-3 bg-secondary rounded-sm mt-1.5 mr-4 flex-shrink-0"></span>
                  <span className="font-body-md text-body-md text-primary">
                    Over 15 years of continuous, locally-owned operation.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="w-3 h-3 bg-secondary rounded-sm mt-1.5 mr-4 flex-shrink-0"></span>
                  <span className="font-body-md text-body-md text-primary">
                    Licensed, insured, and committed to stringent safety
                    standards.
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="w-3 h-3 bg-secondary rounded-sm mt-1.5 mr-4 flex-shrink-0"></span>
                  <span className="font-body-md text-body-md text-primary">
                    Master artisans specializing in seamless mortar matching.
                  </span>
                </li>
              </ul>
              <div className="glass-card p-6 rounded-lg inline-flex flex-col items-start shadow-sm">
                <div className="flex items-center gap-2 mb-2 text-[#FFD700]">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  <span
                    className="material-symbols-outlined"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant italic mb-4">
                  &quot;Their attention to detail on our historic chimney rebuild was
                  phenomenal. Truly craftsmen who care about structural
                  integrity.&quot;
                </p>
                <p className="font-label-md text-label-md text-primary">
                  — Sarah Jenkins, Lexington NC
                </p>
              </div>
            </div>
            {/* Image / Stats */}
            <div className="w-full lg:w-1/2 order-1 lg:order-2 relative">
              <div className="relative rounded-xl overflow-hidden border border-outline-variant masonry-shadow aspect-[4/5] lg:aspect-square">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB--szVVd6htiin1zCDCiyCGGsAyLyZlXEfBZc-_VoNjNf4ixXdx4tZhdeRVDktThNaEcfB65zXYHNPx3HJ-nCnHMiY6vJOEPrS3vQX2gHWRpeAtc9CbAan8uwEuwhwWZyyvZMN6FxesVU0fh5yspMlvZ3-ytNhP2wNMyVy2WwyvpBmjpTq95aqKHK74jvjitHheX7ZNlBWWDJCf1KsF8aD8pTaGSHG1Nwh28qfsuCpRcrKuv42tHJC4kQjXfGv9OfT_wEXEH-rhge4"
                  alt="Architectural detail of a modern home featuring clean brickwork"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Floating Stat Card */}
              <div className="absolute -bottom-6 -left-6 lg:-left-12 glass-card p-6 rounded-xl masonry-shadow border border-outline-variant max-w-[200px]">
                <span className="block font-display-lg text-display-lg text-secondary mb-1">
                  2007
                </span>
                <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wide">
                  Year Established
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
