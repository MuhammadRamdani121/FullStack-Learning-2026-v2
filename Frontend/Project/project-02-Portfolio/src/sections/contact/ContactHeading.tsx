export default function ContactHeading() {
  return (
    <div className="mb-12 text-center">
      <p
        data-reveal
        className="text-brand mb-2 text-sm font-semibold tracking-widest uppercase"
      >
        Get In Touch
      </p>

      <h2
        data-reveal
        id="contact-heading"
        className="text-text text-3xl font-bold md:text-4xl"
      >
        Mari Terhubung
      </h2>

      <p data-reveal className="text-text-muted mx-auto mt-4 max-w-2xl">
        Punya pertanyaan, peluang kerja, atau ingin berkolaborasi? Jangan ragu
        untuk menghubungi saya.
      </p>
    </div>
  );
}
