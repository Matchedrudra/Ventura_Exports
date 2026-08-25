import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const steps = [
  {
    number: "01",
    label: "SELECTED SUPPLY PARTNERS",
    title: "Sourcing",
    description:
      "We work closely with selected Indian suppliers and processors to identify suitable products, grades and supply options for each buyer requirement.",
    image: "/images/how-we-work/sourcing.jpg",
  },
  {
    number: "02",
    label: "SPECIFICATION FOCUSED",
    title: "Quality",
    description:
      "Product specifications are reviewed against the buyer's requirements, with quality documentation and inspection coordinated where applicable.",
    image: "/images/how-we-work/quality.jpg",
  },
  {
    number: "03",
    label: "EXPORT-READY PREPARATION",
    title: "Packing",
    description:
      "Bulk packing is coordinated according to the product, destination and buyer requirements, with practical export handling in mind.",
    image: "/images/how-we-work/packing.jpg",
  },
  {
    number: "04",
    label: "COORDINATED DISPATCH",
    title: "Shipment",
    description:
      "We coordinate with suppliers, freight forwarders and logistics partners to keep documentation, loading and shipment updates organized.",
    image: "/images/how-we-work/shipment.jpg",
  },
];

function HowWeWork() {
  return (
    <section
      id="sourcing"
      className="relative overflow-hidden bg-[var(--ventura-ivory)] text-black"
    >
      <div className="ventura-container py-20 sm:py-24 lg:py-28">

        {/* =====================================================
            HEADER
        ====================================================== */}

        <div className="grid gap-10 md:grid-cols-[0.7fr_1.3fr] md:items-end">

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--ventura-brass)]" />

              <p className="eyebrow text-black/50">
                04 / How We Work
              </p>
            </div>

            <p className="mt-7 max-w-[340px] text-sm leading-6 text-black/50">
              From supplier selection to shipment coordination,
              we keep the practical details moving between Indian
              supply and international buyers.
            </p>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="max-w-[900px] text-[clamp(3rem,6vw,6.5rem)] font-medium leading-[0.9] tracking-[-0.055em]"
          >
            From source
            <span className="display-serif block text-black/45">
              to shipment.
            </span>
          </motion.h2>

        </div>

        {/* =====================================================
            STEPS
        ====================================================== */}

        <div className="mt-14 grid border border-black/[0.12] sm:grid-cols-2 lg:grid-cols-4">

          {steps.map((step, index) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: index * 0.06,
              }}
              className={`
                group
                border-b border-black/[0.12]
                lg:border-b-0
                ${
                  index !== 3
                    ? "lg:border-r"
                    : ""
                }
                ${
                  index % 2 === 0
                    ? "sm:border-r"
                    : ""
                }
                ${
                  index >= 2
                    ? "sm:border-b-0"
                    : ""
                }
              `}
            >

              {/* =================================================
                  IMAGE
              ================================================== */}

              <div className="relative aspect-[1.15/1] overflow-hidden bg-black/10">

                <img
                  src={step.image}
                  alt={`${step.title} — Ventura Exports`}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />

                {/* Image overlay */}

                <div className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-black/10" />

                {/* Top label */}

                <div className="absolute left-5 right-5 top-5 flex items-center gap-3 text-white">

                  <span className="text-[0.55rem] tracking-[0.15em]">
                    {step.number}
                  </span>

                  <span className="h-px w-7 bg-white/50" />

                  <span className="text-[0.52rem] uppercase tracking-[0.16em]">
                    {step.label}
                  </span>

                </div>

                {/* Bottom title */}

                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">

                  <h3 className="text-2xl font-medium tracking-[-0.03em] text-white">
                    {step.title}
                  </h3>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black">
                    <ArrowUpRight
                      size={15}
                      strokeWidth={1.5}
                    />
                  </span>

                </div>

              </div>

              {/* =================================================
                  DESCRIPTION
              ================================================== */}

              <div className="p-6 sm:p-7">

                <div className="mb-5 h-px bg-black/[0.1]" />

                <p className="mb-4 text-[0.55rem] font-medium tracking-[0.15em] text-black/35">
                  {step.number}
                </p>

                <p className="text-sm leading-6 text-black/55">
                  {step.description}
                </p>

              </div>

            </motion.article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default HowWeWork;