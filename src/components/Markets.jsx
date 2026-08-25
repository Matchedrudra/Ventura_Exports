import { motion } from "framer-motion";

const markets = [
  {
    number: "01",
    name: "Middle East",
    description:
      "A key region for Indian food, nutrition and processed ingredient supply, with buyer requirements centered on dependable sourcing and practical export coordination.",
  },
  {
    number: "02",
    name: "Europe",
    description:
      "Supporting enquiries for buyers seeking Indian-origin ingredients with clear specifications, documentation and consistent communication.",
  },
  {
    number: "03",
    name: "Asia",
    description:
      "Connecting international buyers with suitable Indian supply options across selected food and ingredient categories.",
  },
  {
    number: "04",
    name: "North America",
    description:
      "Building relationships with B2B buyers looking for reliable Indian sourcing across specialty and processed ingredients.",
  },
];

function Markets() {
  return (
    <section
      id="markets"
      className="relative overflow-hidden bg-[var(--ventura-black)] text-white"
    >
      <div className="ventura-container py-20 sm:py-24 lg:py-28">

        <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr]">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--ventura-brass)]" />

              <p className="eyebrow">
                05 / Markets
              </p>
            </div>

            <h2 className="mt-8 max-w-[360px] text-4xl font-medium leading-[0.95] tracking-[-0.045em] sm:text-5xl">
              Indian supply,
              <span className="display-serif block text-[var(--ventura-brass-soft)]">
                global demand.
              </span>
            </h2>

            <p className="mt-7 max-w-[360px] text-sm leading-6 text-white/45">
              We work with international B2B buyers and build
              supply relationships around product requirements,
              specifications and destination needs.
            </p>
          </motion.div>

          {/* RIGHT */}

          <div className="border-t border-white/[0.1]">

            {markets.map((market, index) => (
              <motion.div
                key={market.number}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.06,
                }}
                className="grid gap-5 border-b border-white/[0.1] py-7 sm:grid-cols-[70px_0.65fr_1fr] sm:items-start sm:gap-8"
              >

                <span className="text-[0.58rem] tracking-[0.15em] text-white/25">
                  {market.number}
                </span>

                <h3 className="text-2xl font-medium tracking-[-0.03em] text-white/90">
                  {market.name}
                </h3>

                <p className="max-w-[430px] text-sm leading-6 text-white/45">
                  {market.description}
                </p>

              </motion.div>
            ))}

          </div>

        </div>

        {/* BOTTOM NOTE */}

        <div className="mt-10 flex flex-col justify-between gap-3 text-[0.55rem] uppercase tracking-[0.14em] text-white/25 sm:flex-row">
          <span>
            Gujarat · India
          </span>

          <span>
            Indian sourcing · International B2B
          </span>
        </div>

      </div>
    </section>
  );
}

export default Markets;