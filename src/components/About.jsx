export default function About() {
  return (
    <section className="w-full min-h-screen bg-[#F4F5EF] flex items-center justify-center px-10">

      <div className="grid grid-cols-1 text-lg md:grid-cols-2 gap-20 w-[80%] items-center">

        {/* Image Area */}
        <div className="relative flex justify-center">

          {/* Background accent */}
          <div className="absolute w-[70%] h-[70%] bg-[#F2F2F0] rounded-xl"></div>

          {/* Image */}
          <img
            src="/Mac_Order.jpg"
            alt="Macarons"
            className="relative w-[75%] h-auto object-contain"
          />

        </div>

        {/* Text Content */}
        <div>

          <h2
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              letterSpacing: "0.15em"
            }}
            className="text-4xl md:text-5xl text-[#A64833] mb-8"
          >
            OUR STORY
          </h2>

          <p className="text-gray-600 mb-6 leading-relaxed">
            Inspired by the elegance of French patisserie, our macarons are
            crafted with precision and passion. Each shell is delicately baked
            to achieve the perfect texture and paired with rich handcrafted
            fillings.
          </p>

          <p className="text-gray-600 mb-10 leading-relaxed">
            From premium almonds to carefully balanced flavours, every detail
            reflects our dedication to creating an unforgettable macaron
            experience.
          </p>

          <button className="border border-[#A64833] text-[#A64833] px-6 py-2 tracking-wide hover:bg-[#A64833] hover:text-white transition duration-300">
            READ MORE
          </button>

        </div>

      </div>

    </section>
  );
}