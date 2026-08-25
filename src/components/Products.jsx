import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check, ChevronRight } from "lucide-react";

const products = [
  {
    id: "psyllium",
    number: "01",
    name: "Psyllium",
    scientific: "Plantago ovata",
    category: "Dietary Fibre",

    description:
      "Indian-origin psyllium supplied for food, nutrition, dietary fibre and selected pharmaceutical applications.",

    image: "/images/products/psyllium-husk.jpg",

    origin: "India",
    packing: "25 kg / 50 kg or buyer specification",

    tags: ["Dietary fibre", "Food grade", "Bulk supply"],

    availableForms: [
      {
        name: "Psyllium Husk",
        options: ["40 Mesh", "60 Mesh", "80 Mesh", "100 Mesh"],
      },
      {
        name: "Psyllium Seeds",
        options: ["Whole Seeds"],
      },
      {
        name: "Psyllium Powder",
        options: ["Fine Milled"],
      },
    ],
  },

  {
    id: "guar",
    number: "02",
    name: "Guar Gum",
    scientific: "Cyamopsis tetragonoloba",
    category: "Hydrocolloid",

    description:
      "Indian-origin guar gum supplied for food formulation, thickening, stabilization and selected industrial applications.",

    image: "/images/products/guar-gum.jpg",

    origin: "India",
    packing: "25 kg bags or buyer specification",

    tags: ["Hydrocolloid", "Food grade", "Bulk supply"],

    availableForms: [
      {
        name: "Guar Gum Powder",
        options: ["Food Grade"],
      },
      {
        name: "Food Grade",
        options: ["Buyer Specification"],
      },
      {
        name: "Custom Grade",
        options: ["On Enquiry"],
      },
    ],
  },

  {
    id: "onion",
    number: "03",
    name: "Dehydrated Onion",
    scientific: "Allium cepa",
    category: "Dehydrated Ingredient",

    description:
      "Dehydrated onion products sourced from Indian processors for food manufacturing, seasoning, sauces and processed foods.",

    image: "/images/products/dehydrated-onion.jpg",

    origin: "India",
    packing: "10 kg / 20 kg / 25 kg or buyer specification",

    tags: ["Food ingredient", "Seasoning", "Processed foods"],

    availableForms: [
      {
        name: "Onion Flakes",
        options: ["Available"],
      },
      {
        name: "Kibbled Onion",
        options: ["Available"],
      },
      {
        name: "Minced Onion",
        options: ["Available"],
      },
      {
        name: "Onion Powder",
        options: ["Available"],
      },
    ],
  },

  {
    id: "garlic",
    number: "04",
    name: "Dehydrated Garlic",
    scientific: "Allium sativum",
    category: "Dehydrated Ingredient",

    description:
      "Dehydrated garlic sourced from Indian processors for seasoning, food manufacturing, sauces, spice blends and processed foods.",

    image: "/images/products/dehydrated-garlic.jpg",

    origin: "India",
    packing: "10 kg / 20 kg / 25 kg or buyer specification",

    tags: ["Food ingredient", "Seasoning", "Dehydrated"],

    availableForms: [
      {
        name: "Garlic Flakes",
        options: ["Available"],
      },
      {
        name: "Garlic Minced",
        options: ["Available"],
      },
      {
        name: "Garlic Granules",
        options: ["Available"],
      },
      {
        name: "Garlic Powder",
        options: ["Available"],
      },
    ],
  },
];

function Products() {
  const [activeProduct, setActiveProduct] = useState("psyllium");

  const active =
    products.find((product) => product.id === activeProduct) ||
    products[0];

  return (
    <section
      id="products"
      className="relative overflow-hidden bg-[var(--ventura-ivory)] text-[var(--ventura-black)]"
    >
      <div className="ventura-container py-16 sm:py-20 lg:py-24">

        {/* =====================================================
            SECTION HEADING
        ====================================================== */}

        <div className="grid gap-8 lg:grid-cols-[0.6fr_1.4fr] lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--ventura-brass)]" />

              <span className="eyebrow text-black/45">
                02 / Ingredients
              </span>
            </div>

            <p className="max-w-[300px] text-sm leading-6 text-black/50">
              Selected Indian ingredients for international B2B
              procurement.
            </p>
          </div>

          <h2 className="max-w-[780px] text-[clamp(2.7rem,5.5vw,5.5rem)] font-medium leading-[0.88] tracking-[-0.055em]">
            Ingredients with
            <span className="display-serif block text-black/50">
              a supply chain behind them.
            </span>
          </h2>
        </div>

        {/* =====================================================
            PRODUCT DISPLAY
        ====================================================== */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-10"
        >
          {/* ===================================================
              SINGLE PRODUCT FRAME
          ==================================================== */}

          <div className="grid overflow-hidden border border-black/10 lg:h-[560px] lg:grid-cols-[1.35fr_0.65fr]">

            {/* =================================================
                IMAGE
            ================================================== */}

            <div className="group relative h-[330px] overflow-hidden bg-[#d9d5cc] sm:h-[420px] lg:h-full">

              <AnimatePresence mode="wait">
                <motion.img
                  key={active.image}
                  src={active.image}
                  alt={`${active.name} ingredient`}
                  initial={{
                    opacity: 0,
                    scale: 1.03,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 1.02,
                  }}
                  transition={{
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </AnimatePresence>

              {/* Image overlay */}

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />

              {/* Number */}

              <div className="absolute left-5 top-5 flex items-center gap-3 text-[0.55rem] uppercase tracking-[0.16em] text-white/75">
                <span>{active.number}</span>

                <span className="h-px w-6 bg-white/40" />

                Selected ingredient
              </div>

              {/* Image title */}

              <div className="absolute bottom-5 left-5 right-5">
                <p className="mb-1 text-[0.55rem] uppercase tracking-[0.15em] text-white/60">
                  Product focus
                </p>

                <div className="flex items-end justify-between gap-4">
                  <h3 className="text-2xl font-medium tracking-[-0.035em] text-white sm:text-3xl">
                    {active.name}
                  </h3>

                  <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-black sm:flex">
                    <ChevronRight
                      size={17}
                      strokeWidth={1.4}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* =================================================
                PRODUCT INFORMATION
            ================================================== */}

            <div className="flex min-h-0 flex-col overflow-hidden bg-[#e8e5dc] p-5 sm:p-6 lg:h-full lg:p-6">

              {/* HEADER */}

              <div className="flex shrink-0 items-start justify-between gap-3">

                <div className="min-w-0">
                  <p className="eyebrow mb-2 text-black/40">
                    {active.category}
                  </p>

                  <h3 className="text-[clamp(1.8rem,2.8vw,2.8rem)] font-medium leading-[0.88] tracking-[-0.05em]">
                    {active.name}
                  </h3>

                  <p className="mt-2 font-serif text-sm italic text-black/40">
                    {active.scientific}
                  </p>
                </div>

                <span className="flex shrink-0 items-center gap-1.5 pt-1 text-[0.46rem] uppercase tracking-[0.1em] text-black/40">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#71805f]" />
                  Available
                </span>

              </div>

              {/* DESCRIPTION */}

              <p className="mt-4 shrink-0 text-[0.74rem] leading-5 text-black/55">
                {active.description}
              </p>

              {/* QUICK INFO */}

              <div className="mt-4 grid shrink-0 grid-cols-3 border-y border-black/10 py-3">

                <div>
                  <p className="eyebrow mb-1 text-black/35">
                    Origin
                  </p>

                  <p className="text-xs">
                    {active.origin}
                  </p>
                </div>

                <div className="border-l border-black/10 pl-3">
                  <p className="eyebrow mb-1 text-black/35">
                    Forms
                  </p>

                  <p className="text-xs">
                    {active.availableForms.length}
                  </p>
                </div>

                <div className="border-l border-black/10 pl-3">
                  <p className="eyebrow mb-1 text-black/35">
                    Packing
                  </p>

                  <p className="text-xs">
                    On request
                  </p>
                </div>

              </div>

              {/* TAGS */}

              <div className="mt-3 flex shrink-0 flex-wrap gap-1.5">

                {active.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-black/10 px-2 py-1 text-[0.43rem] uppercase tracking-[0.08em] text-black/45"
                  >
                    {tag}
                  </span>
                ))}

              </div>

              {/* =================================================
                  SPECIFICATIONS
              ================================================== */}

              <div className="mt-4 min-h-0 flex-1 overflow-hidden">

                <p className="eyebrow mb-2 text-black/35">
                  Available specifications
                </p>

                <div className="space-y-1.5">

                  {active.availableForms.map((form) => (
                    <div
                      key={form.name}
                      className="flex min-h-[32px] items-center justify-between gap-2 border border-black/[0.07] bg-white/35 px-2.5 py-1.5"
                    >

                      <div className="flex min-w-0 items-center gap-2">

                        <Check
                          size={10}
                          strokeWidth={1.6}
                          className="shrink-0 text-black/35"
                        />

                        <span className="truncate text-[0.62rem] font-medium">
                          {form.name}
                        </span>

                      </div>

                      <div className="flex shrink-0 flex-wrap justify-end gap-1">

                        {form.options.map((option) => (
                          <span
                            key={option}
                            className="border border-black/10 px-1.5 py-1 text-[0.4rem] uppercase tracking-[0.05em] text-black/45"
                          >
                            {option}
                          </span>
                        ))}

                      </div>

                    </div>
                  ))}

                </div>
              </div>

              {/* =================================================
                  CTA
              ================================================== */}

              <div className="mt-3 shrink-0 border-t border-black/10 pt-3">

                <a
                  href="#quote"
                  className="group flex w-full items-center justify-between border border-black/20 bg-transparent px-4 py-3.5 text-[0.57rem] font-medium uppercase tracking-[0.12em] text-black transition-all duration-300 hover:bg-black hover:text-white"
                >

                  <span>
                    Request specification &amp; quote
                  </span>

                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.5}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />

                </a>

              </div>

            </div>
          </div>

          {/* =====================================================
              PRODUCT SWITCHER
          ====================================================== */}

          <div className="grid border-x border-b border-black/10 lg:grid-cols-4">

            {products.map((product) => {

              const isActive =
                activeProduct === product.id;

              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() =>
                    setActiveProduct(product.id)
                  }
                  className={`group relative border-t border-black/10 px-4 py-4 text-left transition-all duration-300 sm:px-5 ${
                    isActive
                      ? "bg-[#dedbd2]"
                      : "bg-transparent hover:bg-black/[0.025]"
                  }`}
                >

                  {/* Active line */}

                  <span
                    className={`absolute left-0 top-0 h-px bg-black transition-all duration-300 ${
                      isActive
                        ? "w-full"
                        : "w-0"
                    }`}
                  />

                  {/* Number + arrow */}

                  <div className="flex items-center justify-between">

                    <span className="text-[0.5rem] tracking-[0.14em] text-black/35">
                      {product.number}
                    </span>

                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.3}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />

                  </div>

                  {/* Category */}

                  <p className="eyebrow mt-4 text-black/35">
                    {product.category}
                  </p>

                  {/* Name */}

                  <h4 className="mt-1.5 text-base font-medium tracking-[-0.025em]">
                    {product.name}
                  </h4>

                  {/* Enquiry */}

                  <div className="mt-3 flex items-center gap-1.5 text-[0.46rem] uppercase tracking-[0.1em] text-black/40">

                    <Check
                      size={10}
                      strokeWidth={1.5}
                    />

                    Enquire

                  </div>

                </button>
              );
            })}

          </div>
        </motion.div>
      </div>

      {/* =====================================================
          FOOTER LINE
      ====================================================== */}

      <div className="border-t border-black/10">

        <div className="ventura-container py-5">

          <div className="flex flex-col justify-between gap-2 text-[0.52rem] uppercase tracking-[0.12em] text-black/35 sm:flex-row">

            <span>
              Specifications and packing according to buyer requirements.
            </span>

            <span>
              Ventura Exports · Ahmedabad · India
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Products;