import { useScrollReveal } from "../../hooks/useScrollReveal";

import CertificatesHeading from "./CertificatesHeading";
import FeaturedCertificates from "./FeaturedCertificates";

export default function CertificatesSection() {
  const sectionRef = useScrollReveal<HTMLElement>({
    y: 30,
    duration: 0.8,
    stagger: 0.15,
    start: "top 80%",
    once: false,
  });

  return (
    <section
      ref={sectionRef}
      id="certificates"
      aria-labelledby="certificates-heading"
      className="border-border border-t px-6 py-20"
    >
      <div className="mx-auto max-w-7xl">
        <CertificatesHeading />
        <FeaturedCertificates />
      </div>
    </section>
  );
}
