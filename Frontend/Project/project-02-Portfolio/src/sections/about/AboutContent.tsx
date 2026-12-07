interface AboutContentProps {
  revealAttribute?: boolean;
}

export default function AboutContent({
  revealAttribute = true,
}: AboutContentProps) {
  return (
    <div className="space-y-6">
      <p
        data-reveal={revealAttribute ? "" : undefined}
        className="text-brand font-medium tracking-widest uppercase"
      >
        About Me
      </p>

      <h2
        data-reveal={revealAttribute ? "" : undefined}
        id="about-heading"
        className="text-3xl font-bold sm:text-4xl"
      >
        Tentang Saya
      </h2>

      <p
        data-reveal={revealAttribute ? "" : undefined}
        className="text-text-secondary leading-relaxed"
      >
        Saya merupakan lulusan Teknik Informatika dari Universitas Pamulang.
        Saya memiliki ketertarikan di bidang pengembangan aplikasi web,
        khususnya Frontend dan Backend Development.
      </p>

      <p
        data-reveal={revealAttribute ? "" : undefined}
        className="text-text-secondary leading-relaxed"
      >
        Saya senang mempelajari teknologi baru dan mengimplementasikannya ke
        dalam project, mulai dari membangun tampilan website hingga
        mengembangkan fungsionalitas aplikasi.
      </p>

      <p
        data-reveal={revealAttribute ? "" : undefined}
        className="text-text-secondary leading-relaxed"
      >
        Saat ini saya terus mengembangkan kemampuan melalui project pribadi dan
        pembelajaran mandiri. Saya terbuka terhadap kesempatan untuk berkembang
        dan berkontribusi dalam lingkungan kerja profesional.
      </p>
    </div>
  );
}
