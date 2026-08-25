import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import siteConfig from "../data/siteConfig";

function Hero() {
  const scrollToProducts = () => {
    document
      .querySelector("#products")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[760px] items-end overflow-hidden bg-[var(--ventura-black)] sm:min-h-screen"
    >
      {/* =====================================================
          HERO IMAGE
          ===================================================== */}
      <div className="absolute inset-0">
        <img
          src={siteConfig.images.hero}
          alt="Bulk ingredient sacks inside an industrial Indian warehouse"
          className="h-full w-full object-cover object-center"
          style={{
            filter: "brightness(1.08) contrast(0.96)",
          }}
        />

        {/* 
          Very light global tone.
          The photograph should remain visible.
        */}
        <div className="absolute inset-0 bg-[#0d0e0d]/[0.06]" />

        {/* 
          LOCALIZED TEXT PROTECTION

          The left side gets a darker transparent field.
          The right side is almost untouched.
        */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(7,8,7,0.72) 0%, rgba(7,8,7,0.48) 24%, rgba(7,8,7,0.18) 47%, rgba(7,8,7,0.02) 72%, transparent 100%)",
          }}
        />

        {/* 
          Gentle lower gradient.
          Much lighter than before.
        */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(0deg, rgba(7,8,7,0.50) 0%, rgba(7,8,7,0.16) 20%, transparent 48%)",
          }}
        />

        {/* Subtle edge vignette — almost invisible */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 68% 45%, transparent 35%, rgba(5,6,5,0.12) 100%)",
          }}
        />
      </div>

      {/* =====================================================
          LOCATION
          ===================================================== */}
      <div className="absolute right-[var(--page-padding)] top-28 z-10 hidden items-center gap-3 text-[0.62rem] uppercase tracking-[0.18em] text-white/65 sm:flex">
        <span className="h-px w-8 bg-[var(--ventura-brass)]/70" />

        <span>Ahmedabad · Gujarat · India</span>
      </div>

      {/* =====================================================
          MAIN CONTENT
          ===================================================== */}
      <div className="ventura-container relative z-10 w-full pb-12 pt-36 sm:pb-16 lg:pb-20">
        <div className="max-w-[980px]">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mb-7 flex items-center gap-3"
          >
            <span className="h-px w-9 bg-[var(--ventura-brass)]" />

            <span className="eyebrow">
              Indian sourcing · global supply
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1,
              delay: 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-[950px] text-balance text-[clamp(3.35rem,7.2vw,7.5rem)] font-medium leading-[0.9] tracking-[-0.055em] text-white"
          >
            Specialty ingredients,
            <span className="display-serif block text-[var(--ventura-ivory)]">
              sourced from India.
            </span>
          </motion.h1>

          {/* Supporting copy + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.38,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-9 grid max-w-[800px] gap-8 md:grid-cols-[1fr_auto] md:items-end"
          >
            <p className="max-w-[570px] text-[0.98rem] leading-7 text-white/78 sm:text-[1.06rem]">
              Ventura Exports connects international B2B buyers with selected
              Indian supply partners across food, nutrition and processed
              ingredients.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#quote"
                className="ventura-button ventura-button-primary"
              >
                Request a Quote
                <ArrowUpRight size={15} strokeWidth={1.7} />
              </a>

              <button
                type="button"
                onClick={scrollToProducts}
                className="ventura-button ventura-button-secondary"
              >
                Explore Products
              </button>
            </div>
          </motion.div>
        </div>

        {/* =====================================================
            BOTTOM INFORMATION STRIP
            ===================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1,
            delay: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-16 grid border-t border-white/[0.22] pt-5 sm:mt-20 sm:grid-cols-3"
        >
          <div className="pb-4 sm:pb-0">
            <p className="eyebrow mb-2">Based in</p>

            <p className="text-sm text-white/75">
              Ahmedabad, Gujarat, India
            </p>
          </div>

          <div className="border-white/[0.16] pb-4 sm:border-l sm:px-6 sm:pb-0">
            <p className="eyebrow mb-2">Focus</p>

            <p className="text-sm text-white/75">
              Food · Nutrition · Ingredients
            </p>
          </div>

          <div className="border-white/[0.16] sm:border-l sm:px-6">
            <p className="eyebrow mb-2">Business</p>

            <p className="text-sm text-white/75">
              B2B sourcing &amp; export coordination
            </p>
          </div>
        </motion.div>
      </div>

      {/* =====================================================
          EXPLORE INDICATOR
          ===================================================== */}
      <motion.button
        type="button"
        onClick={scrollToProducts}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="absolute bottom-7 right-[var(--page-padding)] z-10 hidden items-center gap-3 text-[0.62rem] uppercase tracking-[0.18em] text-white/65 transition-colors duration-300 hover:text-white md:flex"
      >
        <span>Explore</span>

        <ArrowDown size={14} strokeWidth={1.3} />
      </motion.button>
    </section>
  );
}

export default Hero;