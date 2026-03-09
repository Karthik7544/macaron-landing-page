export default function Flavours() {
  return (
    <section className="w-full bg-[#F4F5EF] flex flex-col items-center justify-center py-32">

      {/* Title */}
      <h2
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          letterSpacing: "0.15em"
        }}
        className="text-5xl md:text-6xl text-[#A64833] mb-4"
      >
        OUR FLAVOURS
      </h2>

      <p className="text-gray-600 text-lg mb-16 tracking-widest">
        Delicate. Handcrafted. Unique.
      </p>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-20 w-[75%]">

        {/* Pistachio */}
        <div className="flex flex-col items-center text-center">
          <img src="/Pistachio_Mac.jpg" alt="Pistachio Macaron" className="w-64 h-auto mb-8" />
          <h3
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-3xl text-[#A64833] tracking-wide mb-6 transition-transform duration-300 hover:scale-110 cursor-pointer"
          >
            Pistachio
          </h3>
          <button style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.2em", fontWeight: 500, fontSize: "0.8rem" }}
            className="border border-[#A64833] text-[#A64833] px-8 py-2 hover:bg-[#A64833] hover:text-[#F4F5EF] transition duration-300">
            ORDER
          </button>
        </div>

        {/* Chocolate */}
        <div className="flex flex-col items-center text-center">
          <img src="/Chocolate_Mac.jpg" alt="Chocolate Macaron" className="w-64 h-auto mb-8" />
          <h3
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-3xl text-[#A64833] tracking-wide mb-6 transition-transform duration-300 hover:scale-110 cursor-pointer"
          >
            Chocolate
          </h3>
          <button style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.2em", fontWeight: 500, fontSize: "0.8rem" }}
            className="border border-[#A64833] text-[#A64833] px-8 py-2 hover:bg-[#A64833] hover:text-[#F4F5EF] transition duration-300">
            ORDER
          </button>
        </div>

        {/* Strawberry */}
        <div className="flex flex-col items-center text-center">
          <img src="/Strawberry_Mac.jpg" alt="Strawberry Macaron" className="w-64 h-auto mb-8" />
          <h3
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-3xl text-[#A64833] tracking-wide mb-6 transition-transform duration-300 hover:scale-110 cursor-pointer"
          >
            Strawberry
          </h3>
          <button style={{ fontFamily: "'Cormorant Garamond', serif", letterSpacing: "0.2em", fontWeight: 500, fontSize: "0.8rem" }}
            className="border border-[#A64833] text-[#A64833] px-8 py-2 hover:bg-[#A64833] hover:text-[#F4F5EF] transition duration-300">
            ORDER
          </button>
        </div>

      </div>

    </section>
  );
}