export default function CTA() {
  return (
    <section className="w-full min-h-screen flex items-center justify-center text-center px-8 relative overflow-hidden">

      {/* Background Image */}
      <img
        src="/White_Mac_1.png"
        alt="Macarons Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[#F4F5EF] opacity-60" />

      {/* Content */}
      <div className="relative z-10 max-w-2xl">

        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            letterSpacing: "0.15em"
          }}
          className="text-4xl md:text-5xl text-[#A64833] mb-6"
        >
          READY TO TASTE OUR MACARONS?
        </h2>

        <p className="text-[#4A3728] text-lg mb-10 leading-relaxed">
          Experience delicate flavours and handcrafted perfection inspired by
          the elegance of French patisserie.
        </p>

        <button className="border border-[#A64833] text-[#A64833] px-8 py-3 tracking-wide hover:bg-[#A64833] hover:text-white transition duration-300">
          ORDER NOW
        </button>

      </div>

    </section>
  );
}