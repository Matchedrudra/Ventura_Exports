import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import siteConfig from "../data/siteConfig";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /*
   * ============================================================
   * SMOOTH NAVIGATION WITHOUT URL HASH
   * ============================================================
   *
   * Prevents the browser from changing:
   *
   * venturaexports.in/#quality
   *
   * Instead, it smoothly scrolls directly to the section while
   * keeping the current URL completely unchanged.
   */
  const handleNavigation = (event, href) => {
    event.preventDefault();

    if (!href) return;

    const targetId = href.startsWith("#")
      ? href.substring(1)
      : href;

    const target = document.getElementById(targetId);

    if (!target) return;

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    // Keep mobile menu behavior unchanged.
    setMobileOpen(false);
  };

  const closeMobile = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {/* =====================================================
          DESKTOP / GLOBAL NAVBAR
      ====================================================== */}

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/[0.08] bg-[#0d0e0d]/92 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="ventura-container">
          <div
            className={`flex items-center justify-between transition-all duration-500 ${
              scrolled ? "h-[80px]" : "h-[88px]"
            }`}
          >
            {/* =================================================
                BRAND
            ================================================== */}

            <a
              href="#top"
              onClick={(event) => handleNavigation(event, "#top")}
              className="group relative z-10 flex shrink-0 items-center"
              aria-label="Ventura Exports home"
            >
              {/* Premium logo plaque */}

              <div
                className={`
                  relative flex items-center justify-center
                  overflow-hidden
                  border border-[var(--ventura-brass)]/25
                  bg-[#f2eee4]/95
                  shadow-[0_8px_30px_rgba(0,0,0,0.22)]
                  backdrop-blur-md
                  transition-all duration-500
                  group-hover:border-[var(--ventura-brass)]/45
                  ${
                    scrolled
                      ? "h-[58px] w-[92px] sm:h-[62px] sm:w-[98px]"
                      : "h-[66px] w-[100px] sm:h-[70px] sm:w-[106px]"
                  }
                `}
              >
                {/* Subtle inner frame */}

                <div className="pointer-events-none absolute inset-[4px] border border-black/[0.08]" />

                {/* Very subtle brass accent */}

                <div className="pointer-events-none absolute left-0 top-0 h-px w-1/2 bg-[var(--ventura-brass)]/50" />

                <img
                  src={siteConfig.images.logo}
                  alt="Ventura Exports"
                  className={`
                    relative z-10
                    h-auto w-[78%]
                    object-contain
                    transition-all duration-500
                    ${
                      scrolled
                        ? "max-h-[48px]"
                        : "max-h-[56px]"
                    }
                  `}
                />
              </div>
            </a>

            {/* =================================================
                DESKTOP NAVIGATION
            ================================================== */}

            <nav className="hidden items-center gap-8 lg:flex xl:gap-9">
              {siteConfig.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) =>
                    handleNavigation(event, item.href)
                  }
                  className="group relative py-2 text-[0.69rem] font-medium uppercase tracking-[0.14em] text-white/70 transition-colors duration-300 hover:text-white"
                >
                  {item.label}

                  <span className="absolute bottom-0 left-0 h-px w-0 bg-[var(--ventura-brass)] transition-all duration-300 ease-out group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* =================================================
                DESKTOP ACTIONS
            ================================================== */}

            <div className="hidden items-center gap-5 lg:flex">

              {/* Email */}

              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=rudra@venturaexports.in"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-[0.69rem] font-medium uppercase tracking-[0.12em] text-white/65 transition-colors duration-300 hover:text-white"
              >
                <span>Email</span>

                <ArrowUpRight
                  size={13}
                  strokeWidth={1.5}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              {/* Request Quote */}

              <a
                href="#quote"
                onClick={(event) =>
                  handleNavigation(event, "#quote")
                }
                className="ventura-button ventura-button-primary min-h-[43px] px-5 text-[0.64rem]"
              >
                Request a Quote
              </a>
            </div>

            {/* =================================================
                MOBILE MENU BUTTON
            ================================================== */}

            <button
              type="button"
              onClick={() =>
                setMobileOpen((current) => !current)
              }
              className="relative z-50 flex h-10 w-10 items-center justify-center border border-white/[0.16] bg-black/10 text-white transition-colors duration-300 hover:border-white/30 lg:hidden"
              aria-label={
                mobileOpen ? "Close menu" : "Open menu"
              }
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X
                  size={19}
                  strokeWidth={1.4}
                />
              ) : (
                <Menu
                  size={19}
                  strokeWidth={1.4}
                />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================
          MOBILE NAVIGATION
      ====================================================== */}

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: -20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -20,
            }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="fixed inset-0 z-40 min-h-screen bg-[#0d0e0d] lg:hidden"
          >
            <div className="ventura-container flex min-h-screen flex-col pt-28">

              {/* Mobile navigation links */}

              <nav className="flex flex-col">
                {siteConfig.navigation.map(
                  (item, index) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={(event) =>
                        handleNavigation(
                          event,
                          item.href
                        )
                      }
                      className="group flex items-center justify-between border-b border-white/[0.08] py-5 text-[1.65rem] font-medium tracking-[-0.035em] text-white transition-colors duration-300 hover:text-white/65"
                    >
                      <span>{item.label}</span>

                      <span className="text-[0.62rem] font-medium tracking-[0.15em] text-[var(--ventura-brass)]">
                        {String(index + 1).padStart(
                          2,
                          "0"
                        )}
                      </span>
                    </a>
                  )
                )}
              </nav>

              {/* Mobile contact area */}

              <div className="mt-auto border-t border-white/[0.08] py-8">

                <p className="eyebrow mb-3">
                  Direct B2B enquiries
                </p>

                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=rudra@venturaexports.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[1rem] text-white/75 transition-colors duration-300 hover:text-white"
                >
                  rudra@venturaexports.in
                </a>

                <a
                  href="#quote"
                  onClick={(event) =>
                    handleNavigation(
                      event,
                      "#quote"
                    )
                  }
                  className="ventura-button ventura-button-primary mt-7 w-full"
                >
                  Request a Quote

                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.7}
                  />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;