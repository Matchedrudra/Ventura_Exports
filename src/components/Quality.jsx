import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const qualityPoints = [
  {
    number: "01",
    title: "Specification matching",
    description:
      "We review product form, grade, mesh size, packing and other requirements against the buyer's specification.",
  },
  {
    number: "02",
    title: "Supplier coordination",
    description:
      "Relevant product information and requirements are coordinated with suitable Indian supply partners.",
  },
  {
    number: "03",
    title: "Documentation",
    description:
      "Available product and shipment documentation is coordinated according to the transaction and buyer requirements.",
  },
  {
    number: "04",
    title: "Inspection coordination",
    description:
      "Where applicable, inspection and quality checks can be coordinated with the relevant supplier or inspection partner.",
  },
];

function Quality() {
  return (
    <section
      id="quality"
      className="relative overflow-hidden bg-[var(--ventura-ivory)] text-black"
    >
      <div className="ventura-container py-20 sm:py-24 lg:py-28">

        {/* HEADER */}

        <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:items-end">

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--ventura-brass)]" />

              <p className="eyebrow text-black/50">
                06 / Quality
              </p>
            </div>

            <p className="mt-7 max-w-[350px] text-sm leading-6 text-black/50">
              Clear specifications and practical coordination
              help keep each enquiry aligned from sourcing
              through shipment.
            </p>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="max-w-[900px] text-[clamp(3rem,6vw,6.2rem)] font-medium leading-[0.9] tracking-[-0.055em]"
          >
            Quality starts
            <span className="display-serif block text-black/45">
              with the specification.
            </span>
          </motion.h2>

        </div>

        {/* QUALITY GRID */}

        <div className="mt-14 grid border-t border-black/[0.12] sm:grid-cols-2">

          {qualityPoints.map((item, index) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: index * 0.06,
              }}
              className={`
                border-b border-black/[0.12]
                py-8
                sm:px-8
                ${
                  index % 2 === 1
                    ? "sm:border-l"
                    : ""
                }
                ${
                  index >= 2
                    ? "sm:border-b-0"
                    : ""
                }
              `}
            >

              <div className="flex items-start justify-between gap-6">

                <h3 className="text-xl font-medium tracking-[-0.025em]">
                  {item.title}
                </h3>

                <span className="text-[0.55rem] tracking-[0.15em] text-black/30">
                  {item.number}
                </span>

              </div>

              <p className="mt-4 max-w-[420px] text-sm leading-6 text-black/50">
                {item.description}
              </p>

              <div className="mt-7 flex items-center gap-2 text-[0.55rem] font-medium uppercase tracking-[0.14em] text-black/35">
                <span>Ventura coordination</span>

                <ArrowUpRight
                  size={13}
                  strokeWidth={1.4}
                />
              </div>

            </motion.div>
          ))}

        </div>

        {/* DISCLAIMER / POSITIONING */}

        <div className="mt-10 border-t border-black/[0.1] pt-6">

          <p className="max-w-[800px] text-[0.68rem] leading-5 text-black/40">
            Product specifications, documentation and inspection
            arrangements depend on the product, supplier and buyer
            requirements. Ventura coordinates these details as
            applicable to each enquiry.
          </p>

        </div>

      </div>
    </section>
  );
}

export default Quality;