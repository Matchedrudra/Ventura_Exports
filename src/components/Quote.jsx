import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";

const products = [
  "Psyllium Husk",
  "Psyllium Seeds",
  "Psyllium Powder",
  "Guar Gum — Food Grade",
  "Dehydrated Onion",
  "Dehydrated Garlic",
  "Other / Discuss",
];

function Quote() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = formData.get("name");
    const company = formData.get("company");
    const country = formData.get("country");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const product = formData.get("product");
    const quantity = formData.get("quantity");
    const packing = formData.get("packing");
    const destination = formData.get("destination");
    const message = formData.get("message");

    const subject = `B2B Enquiry — ${product}`;

    const body = `
VENTURA EXPORTS — B2B PRODUCT ENQUIRY

BUYER INFORMATION
-----------------
Name: ${name}
Company: ${company}
Country: ${country}
Business Email: ${email}
Phone / WhatsApp: ${phone || "Not provided"}

PRODUCT REQUIREMENT
-------------------
Product: ${product}
Required Quantity: ${quantity}
Packing Requirement: ${packing || "Not specified"}
Destination Port / City: ${destination || "Not specified"}

SPECIFICATION / MESSAGE
-----------------------
${message || "No additional message provided."}

-----------------
Sent through the Ventura Exports website.
https://venturaexports.in
`.trim();

    const mailto = `mailto:rudra@venturaexports.in?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setSubmitted(true);
  };

  return (
    <section
      id="quote"
      className="relative overflow-hidden bg-[var(--ventura-black)] text-white"
    >
      {/* Subtle background detail */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute right-[-15%] top-[-25%] h-[520px] w-[520px] rounded-full border border-white/[0.035]" />
        <div className="absolute right-[-10%] top-[-15%] h-[390px] w-[390px] rounded-full border border-white/[0.025]" />
      </div>

      <div className="ventura-container relative py-20 sm:py-24 lg:py-28">

        {/* =====================================================
            HEADER
        ====================================================== */}

        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">

          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--ventura-brass)]" />

              <span className="eyebrow">
                05 / Request a Quote
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="max-w-[850px] text-balance text-[clamp(2.8rem,5vw,5.5rem)] font-medium leading-[0.9] tracking-[-0.055em]">
              Tell us what you
              <span className="display-serif block text-[var(--ventura-brass-soft)]">
                need to source.
              </span>
            </h2>
          </motion.div>

        </div>

        {/* INTRO */}

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mt-8 max-w-[650px] text-sm leading-6 text-white/50 sm:text-base sm:leading-7"
        >
          Share your product requirement and destination details.
          We'll review the enquiry and coordinate with suitable Indian
          supply partners based on your requirements.
        </motion.p>

        {/* =====================================================
            FORM AREA
        ====================================================== */}

        <div className="mt-12 grid border border-white/[0.1] lg:grid-cols-[0.68fr_1.32fr]">

          {/* =================================================
              LEFT INFORMATION
          ================================================== */}

          <div className="border-b border-white/[0.1] bg-[#111210] p-7 sm:p-9 lg:border-b-0 lg:border-r lg:p-10">

            <p className="eyebrow mb-6">
              Direct B2B enquiries
            </p>

            <h3 className="max-w-[330px] text-2xl font-medium leading-[1.05] tracking-[-0.04em] text-white sm:text-3xl">
              A clear requirement helps us source more precisely.
            </h3>

            <p className="mt-5 max-w-[360px] text-sm leading-6 text-white/45">
              Product specifications, quantity, packing and destination
              information help us understand the requirement before
              coordinating with supply partners.
            </p>

            {/* CONTACT */}

            <div className="mt-8 border-t border-white/[0.08] pt-6">

              <div className="flex items-start gap-3">

                <Mail
                  size={15}
                  strokeWidth={1.3}
                  className="mt-0.5 text-[var(--ventura-brass)]"
                />

                <div>
                  <p className="eyebrow mb-1">
                    Email
                  </p>

                  <a
                    href="mailto:rudra@venturaexports.in"
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    rudra@venturaexports.in
                  </a>
                </div>

              </div>

              <div className="mt-5 flex items-start gap-3">

                <MapPin
                  size={15}
                  strokeWidth={1.3}
                  className="mt-0.5 text-[var(--ventura-brass)]"
                />

                <div>
                  <p className="eyebrow mb-1">
                    Location
                  </p>

                  <p className="text-sm text-white/70">
                    Ahmedabad, Gujarat, India
                  </p>
                </div>

              </div>

            </div>

            {/* WHAT HAPPENS NEXT */}

            <div className="mt-8 border-t border-white/[0.08] pt-6">

              <p className="eyebrow mb-4">
                What happens next
              </p>

              <div className="grid gap-2.5">

                {[
                  "Requirement reviewed",
                  "Suitable supply partners identified",
                  "Specification & commercial details discussed",
                  "Export coordination",
                ].map((item, index) => (

                  <div
                    key={item}
                    className="flex items-center gap-3"
                  >

                    <span className="flex h-5 w-5 shrink-0 items-center justify-center border border-white/[0.12] text-[0.48rem] text-white/35">
                      0{index + 1}
                    </span>

                    <span className="text-xs text-white/45">
                      {item}
                    </span>

                  </div>

                ))}

              </div>

            </div>

          </div>

          {/* =================================================
              FORM
          ================================================== */}

          <div className="bg-[#e8e5dc] p-6 text-black sm:p-8 lg:p-9">

            {submitted ? (

              <div className="flex min-h-[430px] flex-col items-center justify-center px-5 text-center">

                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-black/15">
                  <Check
                    size={22}
                    strokeWidth={1.4}
                  />
                </div>

                <p className="eyebrow mt-6 text-black/40">
                  Enquiry prepared
                </p>

                <h3 className="mt-3 max-w-[420px] text-3xl font-medium leading-[1] tracking-[-0.04em]">
                  Your enquiry is ready to send.
                </h3>

                <p className="mt-4 max-w-[420px] text-sm leading-6 text-black/50">
                  Your email application should have opened with the enquiry
                  addressed to rudra@venturaexports.in.
                </p>

                <a
                  href="mailto:rudra@venturaexports.in"
                  className="mt-7 inline-flex items-center gap-3 border-b border-black pb-2 text-[0.65rem] font-medium uppercase tracking-[0.12em]"
                >
                  Email Ventura directly

                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.4}
                  />
                </a>

              </div>

            ) : (

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
              >

                {/* BUYER INFORMATION */}

                <div>

                  <div className="mb-4 flex items-center justify-between border-b border-black/10 pb-2.5">

                    <p className="eyebrow text-black/40">
                      Buyer information
                    </p>

                    <span className="hidden text-[0.48rem] uppercase tracking-[0.1em] text-black/30 sm:block">
                      * Required
                    </span>

                  </div>

                  <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">

                    <Field
                      label="Full name"
                      name="name"
                      placeholder="Full name"
                      required
                    />

                    <Field
                      label="Company name"
                      name="company"
                      placeholder="Company name"
                      required
                    />

                    <Field
                      label="Business email"
                      name="email"
                      type="email"
                      placeholder="name@company.com"
                      required
                    />

                    <Field
                      label="Country"
                      name="country"
                      placeholder="Country"
                      required
                    />

                    <Field
                      label="Phone / WhatsApp"
                      name="phone"
                      placeholder="+Country code"
                    />

                  </div>

                </div>

                {/* PRODUCT REQUIREMENT */}

                <div>

                  <div className="mb-4 flex items-center border-b border-black/10 pb-2.5">

                    <p className="eyebrow text-black/40">
                      Product requirement
                    </p>

                  </div>

                  <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">

                    {/* PRODUCT */}

                    <div className="sm:col-span-2">

                      <label
                        htmlFor="product"
                        className="mb-1.5 block text-[0.58rem] font-medium uppercase tracking-[0.1em] text-black/45"
                      >
                        Product *
                      </label>

                      <select
                        id="product"
                        name="product"
                        required
                        defaultValue=""
                        className="w-full appearance-none border-b border-black/20 bg-transparent px-0 py-2.5 text-sm outline-none transition-colors focus:border-black"
                      >

                        <option
                          value=""
                          disabled
                        >
                          Select a product
                        </option>

                        {products.map((product) => (
                          <option
                            key={product}
                            value={product}
                          >
                            {product}
                          </option>
                        ))}

                      </select>

                    </div>

                    <Field
                      label="Required quantity"
                      name="quantity"
                      placeholder="e.g. 1 MT / 5 MT / 1 FCL"
                      required
                    />

                    <Field
                      label="Destination port / city"
                      name="destination"
                      placeholder="e.g. Jebel Ali, Dubai"
                    />

                    <Field
                      label="Packing requirement"
                      name="packing"
                      placeholder="e.g. 25 kg bags / buyer specification"
                    />

                  </div>

                </div>

                {/* MESSAGE */}

                <div>

                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-[0.58rem] font-medium uppercase tracking-[0.1em] text-black/45"
                  >
                    Specification / message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    placeholder="Grade, mesh size, application, packaging, destination or other requirement."
                    className="w-full resize-none border-b border-black/20 bg-transparent px-0 py-2.5 text-sm leading-6 outline-none transition-colors placeholder:text-black/30 focus:border-black"
                  />

                </div>

                {/* SUBMIT */}

                <div className="border-t border-black/10 pt-5">

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div className="flex items-start gap-2.5">

                      <MessageCircle
                        size={15}
                        strokeWidth={1.3}
                        className="mt-0.5 shrink-0 text-black/35"
                      />

                      <p className="max-w-[300px] text-[0.62rem] leading-5 text-black/40">
                        Your enquiry will open your email application,
                        addressed directly to Ventura Exports.
                      </p>

                    </div>

                    <button
                      type="submit"
                      className="group flex min-h-[46px] shrink-0 items-center justify-between gap-8 bg-[#111210] px-6 text-[0.6rem] font-medium uppercase tracking-[0.12em] text-white transition-all duration-300 hover:bg-black"
                    >
                      Send enquiry

                      <ArrowUpRight
                        size={15}
                        strokeWidth={1.5}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />

                    </button>

                  </div>

                </div>

              </form>

            )}

          </div>

        </div>

        {/* =====================================================
            BOTTOM NOTE
        ====================================================== */}

        <div className="mt-7 flex flex-col justify-between gap-2 text-[0.52rem] uppercase tracking-[0.12em] text-white/25 sm:flex-row">

          <span>
            Ventura Exports · Ahmedabad · Gujarat · India
          </span>

          <span>
            B2B sourcing &amp; export coordination
          </span>

        </div>

      </div>
    </section>
  );
}

/* =============================================================
   REUSABLE FIELD
============================================================= */

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required = false,
}) {
  return (
    <div>

      <label
        htmlFor={name}
        className="mb-1.5 block text-[0.58rem] font-medium uppercase tracking-[0.1em] text-black/45"
      >
        {label}
        {required ? " *" : ""}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full border-b border-black/20 bg-transparent px-0 py-2.5 text-sm outline-none transition-colors placeholder:text-black/30 focus:border-black"
      />

    </div>
  );
}

export default Quote;