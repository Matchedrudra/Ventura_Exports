import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0d0e0d] py-24 sm:py-32 lg:py-40"
    >
      <div className="ventura-container">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
          >
            <p className="eyebrow">Contact / 11</p>

            <h2 className="mt-7 max-w-xl text-[clamp(2.8rem,5.5vw,5.8rem)] font-medium leading-[0.92] tracking-[-0.055em] text-white">
              Let's discuss your{" "}
              <span className="display-serif text-[var(--ventura-brass-soft)]">
                requirement.
              </span>
            </h2>

            <p className="mt-8 max-w-md text-base leading-7 text-white/55">
              Tell us what you are looking to source, where it needs to go,
              and the quantity you are considering. We will coordinate the
              next step with our Indian supply partners.
            </p>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="border-t border-white/[0.1]"
          >
            <a
              href="mailto:rudra@venturaexports.in"
              className="group flex items-center justify-between border-b border-white/[0.1] py-7 transition-colors hover:bg-white/[0.025] sm:py-9"
            >
              <div className="flex items-center gap-5">
                <span className="flex h-11 w-11 items-center justify-center border border-white/[0.1] text-[var(--ventura-brass-soft)]">
                  <Mail size={17} strokeWidth={1.4} />
                </span>

                <div>
                  <p className="eyebrow mb-2">Email</p>
                  <p className="text-base text-white/80 sm:text-lg">
                    rudra@venturaexports.in
                  </p>
                </div>
              </div>

              <ArrowUpRight
                size={19}
                strokeWidth={1.3}
                className="text-white/30 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--ventura-brass-soft)]"
              />
            </a>

            <a
              href="#quote"
              className="group flex items-center justify-between border-b border-white/[0.1] py-7 transition-colors hover:bg-white/[0.025] sm:py-9"
            >
              <div className="flex items-center gap-5">
                <span className="flex h-11 w-11 items-center justify-center border border-white/[0.1] text-[var(--ventura-brass-soft)]">
                  <MessageCircle size={17} strokeWidth={1.4} />
                </span>

                <div>
                  <p className="eyebrow mb-2">B2B enquiry</p>
                  <p className="text-base text-white/80 sm:text-lg">
                    Request a quotation
                  </p>
                </div>
              </div>

              <ArrowUpRight
                size={19}
                strokeWidth={1.3}
                className="text-white/30 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[var(--ventura-brass-soft)]"
              />
            </a>

            <div className="grid grid-cols-2 gap-6 py-7 sm:py-9">
              <div>
                <p className="eyebrow mb-2">Location</p>
                <p className="text-sm leading-6 text-white/55">
                  Ahmedabad
                  <br />
                  Gujarat, India
                </p>
              </div>

              <div>
                <p className="eyebrow mb-2">Business</p>
                <p className="text-sm leading-6 text-white/55">
                  Merchant export
                  <br />
                  B2B sourcing
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Closing line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-20 border-t border-white/[0.1] pt-6"
        >
          <div className="flex flex-col justify-between gap-3 text-[0.62rem] uppercase tracking-[0.16em] text-white/30 sm:flex-row">
            <span>Ventura Exports · Ahmedabad, India</span>
            <span>Indian sourcing · Global supply</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;