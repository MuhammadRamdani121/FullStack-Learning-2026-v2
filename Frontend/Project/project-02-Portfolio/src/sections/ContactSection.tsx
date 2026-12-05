import { Send } from "lucide-react";
import ContactInfo from "../components/contact/ContactInfo";

export default function ContactSection() {
  const email = "your.email@gmail.com";

  return (
    <section id="contact" className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <p className="text-brand mb-2 text-sm font-semibold tracking-widest uppercase">
            Get In Touch
          </p>

          <h2 className="text-text text-3xl font-bold md:text-4xl">
            Mari Terhubung
          </h2>

          <p className="text-text-muted mx-auto mt-4 max-w-2xl">
            Punya pertanyaan, peluang kerja, atau ingin berkolaborasi? Jangan
            ragu untuk menghubungi saya.
          </p>
        </div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Contact Message */}
          <div className="border-border bg-surface flex flex-col justify-between rounded-2xl border p-8">
            <div>
              <span className="bg-brand/10 text-brand mb-6 flex h-14 w-14 items-center justify-center rounded-2xl">
                <Send size={26} />
              </span>

              <h3 className="text-text text-2xl font-bold">
                Mari Diskusikan Sesuatu
              </h3>

              <p className="text-text-muted mt-4 leading-relaxed">
                Saya terbuka untuk kesempatan kerja, proyek, maupun kolaborasi
                yang dapat membantu saya berkembang sebagai Junior Full Stack
                Developer.
              </p>
            </div>

            <a
              href={`mailto:${email}?subject=${encodeURIComponent("Peluang Kerja / Kolaborasi")}`}
              className="bg-brand hover:bg-brand-hover mt-8 inline-flex w-fit items-center gap-2 rounded-lg px-6 py-3 font-medium text-white transition-colors"
            >
              Hubungi Saya
              <Send size={17} />
            </a>
          </div>

          {/* Contact Information */}
          <ContactInfo />
        </div>
      </div>
    </section>
  );
}
