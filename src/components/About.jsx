import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import siteConfig from "../data/siteConfig";

function About() {
  const strengths = [
    {
      title: "Trusted sourcing",
      description:
        "We work closely with multiple selected Indian suppliers and processors to identify suitable products for international buyers.",
    },
    {
      title: "Specification matching",
      description:
        "Product form, grade, mesh size, packing and other requirements are aligned with the buyer's specification.",
    },
    {
      title: "Responsive support",
      description:
        "Clear communication and timely updates throughout enquiry, sourcing, documentation and shipment coordination.",
    },
    {
      title: "Export coordination",
      description:
        "We coordinate with suppliers and logistics partners to keep the export process organized from enquiry to dispatch.",
    },
  ];

  return (
    <section
      id="about"
      className="overflow-hidden bg-[var(--ventura-black)] text-white"
    >
      <div className="ventura-container py-16 sm:py-20 lg:py-24">

        {/* =====================================================
            INTRO HEADING
        ====================================================== */}

        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.7fr] lg:gap-20">

          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow">
              01 / About Ventura
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85 }}
          >
            <h2 className="max-w-[1000px] text-balance text-[clamp(2.3rem,5vw,5rem)] font-medium leading-[0.98] tracking-[-0.05em] text-white">
              A sourcing partner between{" "}
              <span className="display-serif text-[var(--ventura-brass-soft)]">
                Indian supply
              </span>{" "}
              and international demand.
            </h2>
          </motion.div>

        </div>

        {/* =====================================================
            MAIN STATEMENT
        ====================================================== */}

        <div className="mt-12 grid border-t border-white/[0.1] lg:grid-cols-[1.15fr_0.85fr]">

          {/* =================================================
              LEFT — STATEMENT
          ================================================== */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="border-b border-white/[0.1] py-9 lg:border-b-0 lg:border-r lg:pr-20 lg:py-12"
          >

            <p className="max-w-[700px] text-xl leading-8 text-white/75 sm:text-2xl sm:leading-9">
              {siteConfig.positioning.introduction}
            </p>

            <p className="mt-6 max-w-[650px] text-sm leading-7 text-[var(--ventura-muted)]">
              {siteConfig.positioning.statement}
            </p>

            {/* LOCATION */}

            <div className="mt-8 flex items-center gap-5 border-t border-white/[0.08] pt-6">

              <div>
                <p className="eyebrow mb-2">
                  Based in
                </p>

                <p className="text-lg text-white/80">
                  Gujarat, India
                </p>
              </div>

              <span className="h-8 w-px bg-white/[0.12]" />

              <div>
                <p className="eyebrow mb-2">
                  Serving
                </p>

                <p className="text-lg text-white/80">
                  International B2B
                </p>
              </div>

            </div>

          </motion.div>

          {/* =================================================
              RIGHT — ROLE
          ================================================== */}

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="flex flex-col justify-between py-9 lg:pl-20 lg:py-12"
          >

            <div>

              <p className="eyebrow mb-6">
                The role we play
              </p>

              <div className="space-y-4">

                {[
                  "Source",
                  "Qualify",
                  "Coordinate",
                  "Export",
                ].map((item, index) => (

                  <div
                    key={item}
                    className="flex items-center justify-between border-b border-white/[0.08] pb-4"
                  >

                    <span className="text-lg text-white/80">
                      {item}
                    </span>

                    <span className="text-[0.65rem] tracking-[0.15em] text-[var(--ventura-muted-dark)]">
                      0{index + 1}
                    </span>

                  </div>

                ))}

              </div>

            </div>

            <a
              href="#products"
              className="mt-8 inline-flex w-fit items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.13em] text-[var(--ventura-brass-soft)] transition-colors hover:text-white"
            >
              Explore our ingredients

              <ArrowUpRight
                size={14}
                strokeWidth={1.5}
              />
            </a>

          </motion.div>

        </div>

        {/* =====================================================
            WHY VENTURA
        ====================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mt-12 border-t border-white/[0.1] pt-8"
        >

          <div className="grid gap-6 lg:grid-cols-[0.65fr_1.35fr]">

            {/* =================================================
                HEADING
            ================================================== */}

            <div>

              <p className="eyebrow">
                Why Ventura
              </p>

              <h3 className="mt-4 max-w-[320px] text-3xl font-medium leading-[1] tracking-[-0.04em] text-white">
                Built around reliable sourcing and clear communication.
              </h3>

            </div>

            {/* =================================================
                STRENGTHS
            ================================================== */}

            <div className="grid border-t border-white/[0.08] sm:grid-cols-2 sm:border-t-0">

              {strengths.map((item, index) => (

                <div
                  key={item.title}
                  className={`border-b border-white/[0.08] py-6 sm:px-7 ${
                    index % 2 === 1
                      ? "sm:border-l"
                      : ""
                  } ${
                    index >= 2
                      ? "sm:border-b-0"
                      : ""
                  }`}
                >

                  <div className="flex items-start justify-between gap-5">

                    <p className="text-lg font-medium text-white/85">
                      {item.title}
                    </p>

                    <span className="text-[0.58rem] tracking-[0.14em] text-white/25">
                      0{index + 1}
                    </span>

                  </div>

                  <p className="mt-3 max-w-[360px] text-sm leading-6 text-[var(--ventura-muted)]">
                    {item.description}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default About;