export default function HeroImage() {
  return (
    <div
      data-hero="image"
      className="order-1 flex justify-center md:order-2 md:justify-end"
    >
      <img
        src="/images/FotoDiri.png"
        alt="Foto Muhammad Ramdani"
        className="border-border aspect-square w-64 rounded-full border-4 object-cover shadow-2xl sm:w-80 lg:w-100"
      />
    </div>
  );
}
