import { Send } from "lucide-react";
import { useScrollReveal } from "../../hooks/useScrollReveal";

import ContactInfo from "../../components/contact/ContactInfo";
import ContactHeading from "./ContactHeading";

export default function ContactSection() {
  const sectionRef = useScrollReveal<HTMLElement>({
    y: 30,
    duration: 0.8,
    stagger: 0.15,
    start: "top 80%",
    once: false,
  });

  const email = "muhamadramdani121.mr60@gmail.com";

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-heading"
      className="border-border border-t px-6 py-20"
    >
      <div className="mx-auto max-w-7xl">
        <ContactHeading />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Contact Message */}
          <div
            data-reveal
            className="border-border bg-surface flex flex-col justify-between rounded-2xl border p-8"
          >
            <div>
              <span className="bg-surface-light text-text-primary mb-6 flex h-14 w-14 items-center justify-center rounded-2xl">
                <Send size={26} />
              </span>

              <h3 className="text-text-primary text-2xl font-bold">
                Mari Diskusikan Sesuatu
              </h3>

              <p className="text-text-secondary mt-4 leading-relaxed">
                Saya terbuka untuk kesempatan kerja, proyek, maupun kolaborasi
                yang dapat membantu saya berkembang sebagai Junior Full Stack
                Developer.
              </p>
            </div>

            <a
              href={`mailto:${email}?subject=${encodeURIComponent("Peluang Kerja / Kolaborasi")}`}
              className="bg-brand text-background hover:bg-brand-hover mt-8 inline-flex w-fit items-center gap-2 rounded-lg px-6 py-3 font-medium transition-colors"
            >
              Hubungi Saya
              <Send size={17} />
            </a>
          </div>

          {/* Contact Information */}
          <div data-reveal>
            <ContactInfo />
          </div>
        </div>
      </div>
    </section>
  );
}
