export default function FC() {
  return (
    <section className="w-full min-h-screen bg-[#EDE8E0] flex flex-row items-center justify-center">

      {/* Left — Image */}
      <div className="w-1/2 h-screen overflow-hidden">
        <img
          src="/Mac_Pac.jpg"
          alt="Featured Macaron Collection"
          className="w-full h-full object-cover object-bottom"
        />
      </div>

      {/* Right — Text */}
      <div className="w-1/2 flex flex-col items-start justify-center px-20">

        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            letterSpacing: "0.3em",
            fontWeight: 400,
          }}
          className="text-[#A64833] text-sm mb-6 tracking-widest"
        >
          FEATURED COLLECTION
        </p>

        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            letterSpacing: "0.1em",
            lineHeight: "1.1",
          }}
          className="text-5xl md:text-6xl text-[#A64833] mb-8"
        >
          CURATED FOR<br />
          <span style={{ fontStyle: "italic" }}>PERFECTION.</span>
        </h2>

        <p className="text-[#6B4C3B] text-lg mb-12 max-w-[380px] leading-relaxed">
          Each box is thoughtfully assembled — a harmony of flavours, textures and colours designed to delight every sense.
        </p>

        <button
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            letterSpacing: "0.2em",
            fontWeight: 600,
            fontSize: "0.85rem",
          }}
          className="border border-[#A64833] text-[#A64833] px-10 py-3 hover:bg-[#A64833] hover:text-[#EDE8E0] transition duration-300"
        >
          EXPLORE COLLECTION
        </button>

      </div>

    </section>
  );
}