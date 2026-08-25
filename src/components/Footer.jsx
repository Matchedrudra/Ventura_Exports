import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import siteConfig from "../data/siteConfig";

function Footer() {
  const email = "rudra@venturaexports.in";

  return (
    <footer className="bg-[#111210] text-white">

      {/* =====================================================
          MAIN FOOTER
      ====================================================== */}

      <div className="ventura-container py-16 sm:py-20 lg:py-24">

        <div className="grid gap-14 lg:grid-cols-[1.25fr_0.7fr_0.7fr_1.1fr]">

          {/* =================================================
              BRAND
          ================================================== */}

          <div className="max-w-[360px]">

            <a
              href="#top"
              className="inline-flex items-center"
              aria-label="Ventura Exports home"
            >
              <img
                src={siteConfig.images.logo}
                alt="Ventura Exports"
                className="h-16 w-auto object-contain sm:h-20"
              />
            </a>

            <p className="mt-7 max-w-[330px] text-sm leading-7 text-white/50">
              Ventura Exports connects international B2B buyers
              with selected Indian supply partners across food,
              nutrition and processed ingredients.
            </p>

            <div className="mt-7 flex items-center gap-2 text-[0.58rem] uppercase tracking-[0.15em] text-white/35">
              <span className="h-px w-7 bg-[var(--ventura-brass)]" />
              Gujarat · India
            </div>

          </div>

          {/* =================================================
              EXPLORE
          ================================================== */}

          <div>

            <p className="eyebrow text-white/35">
              Explore
            </p>

            <nav className="mt-6 flex flex-col gap-4">

              <a
                href="#top"
                className="group flex items-center justify-between text-sm text-white/60 transition-colors hover:text-white"
              >
                <span>Home</span>

                <ArrowUpRight
                  size={13}
                  strokeWidth={1.4}
                  className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </a>

              <a
                href="#about"
                className="group flex items-center justify-between text-sm text-white/60 transition-colors hover:text-white"
              >
                <span>About</span>

                <ArrowUpRight
                  size={13}
                  strokeWidth={1.4}
                  className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </a>

              <a
                href="#products"
                className="group flex items-center justify-between text-sm text-white/60 transition-colors hover:text-white"
              >
                <span>Products</span>

                <ArrowUpRight
                  size={13}
                  strokeWidth={1.4}
                  className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </a>

              <a
                href="#sourcing"
                className="group flex items-center justify-between text-sm text-white/60 transition-colors hover:text-white"
              >
                <span>Sourcing</span>

                <ArrowUpRight
                  size={13}
                  strokeWidth={1.4}
                  className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </a>

              <a
                href="#quality"
                className="group flex items-center justify-between text-sm text-white/60 transition-colors hover:text-white"
              >
                <span>Quality</span>

                <ArrowUpRight
                  size={13}
                  strokeWidth={1.4}
                  className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </a>

              <a
                href="#quote"
                className="group flex items-center justify-between text-sm text-white/60 transition-colors hover:text-white"
              >
                <span>Request a Quote</span>

                <ArrowUpRight
                  size={13}
                  strokeWidth={1.4}
                  className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                />
              </a>

            </nav>

          </div>

          {/* =================================================
              BUSINESS
          ================================================== */}

          <div>

            <p className="eyebrow text-white/35">
              Business
            </p>

            <div className="mt-6 space-y-5">

              <div>
                <p className="text-[0.58rem] uppercase tracking-[0.12em] text-white/30">
                  Supply network
                </p>

                <p className="mt-2 text-sm leading-6 text-white/60">
                  Selected Indian supply partners
                </p>
              </div>

              <div>
                <p className="text-[0.58rem] uppercase tracking-[0.12em] text-white/30">
                  Focus
                </p>

                <p className="mt-2 text-sm leading-6 text-white/60">
                  Food · Nutrition · Ingredients
                </p>
              </div>

              <div>
                <p className="text-[0.58rem] uppercase tracking-[0.12em] text-white/30">
                  Location
                </p>

                <p className="mt-2 text-sm leading-6 text-white/60">
                  Gujarat, India
                </p>
              </div>

            </div>

          </div>

          {/* =================================================
              CONTACT
          ================================================== */}

          <div>

            <p className="eyebrow text-white/35">
              Contact
            </p>

            <div className="mt-6">

              <div className="flex items-start gap-3">

                <MapPin
                  size={16}
                  strokeWidth={1.3}
                  className="mt-1 shrink-0 text-[var(--ventura-brass)]"
                />

                <p className="text-sm leading-6 text-white/55">
                  Gujarat, India
                  <br />
                  Serving international B2B buyers
                </p>

              </div>

              <a
                href={`mailto:${email}`}
                className="group mt-6 flex items-center gap-3 text-sm text-white/65 transition-colors hover:text-white"
              >

                <Mail
                  size={16}
                  strokeWidth={1.3}
                  className="text-[var(--ventura-brass)]"
                />

                <span>{email}</span>

                <ArrowUpRight
                  size={13}
                  strokeWidth={1.4}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />

              </a>

              {/* Direct enquiry */}

              <div className="mt-8 border-t border-white/[0.08] pt-6">

                <p className="text-[0.58rem] uppercase tracking-[0.13em] text-white/30">
                  Direct B2B enquiries
                </p>

                <a
                  href="#quote"
                  className="group mt-3 inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                >
                  Request a specification & quote

                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.4}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* =====================================================
          BOTTOM BAR
      ====================================================== */}

      <div className="border-t border-white/[0.08]">

        <div className="ventura-container flex flex-col justify-between gap-4 py-6 text-[0.55rem] uppercase tracking-[0.12em] text-white/30 sm:flex-row">

          <p>
            © {new Date().getFullYear()} Ventura Exports. All rights reserved.
          </p>

          <div className="flex gap-6">

            <span>
              Gujarat · India
            </span>

            <span>
              B2B Sourcing & Export
            </span>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;