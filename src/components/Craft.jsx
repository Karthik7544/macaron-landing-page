export default function Craft() {
  return (
    <section className="w-full min-h-screen bg-[#F4F5EF] flex flex-col items-center justify-center px-8 pb-24">

      {/* Title */}
      <h2
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          letterSpacing: "0.15em"
        }}
        className="text-4xl md:text-5xl text-[#A64833] mb-6 text-center"
      >
        THE CRAFT
      </h2>

      <p className="text-gray-600 text-lg mb-20 text-center tracking-wide">
        Behind every macaron is a delicate balance of ingredients, technique and patience.
      </p>

      {/* Process Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 w-[75%] text-center">

        {/* Step 1 */}
        <div className="flex flex-col items-center">
          <img src="/Pow_Sugar_1.png" alt="Premium Ingredients"
            className="w-48 h-48 object-cover rounded-full mb-6 ring-6 ring-[#EDE8E0] ring-offset-6 ring-offset-[#F4F5EF]" />
          <h3
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-3xl text-[#A64833] mb-4 transition-transform duration-300 hover:scale-110 cursor-pointer"
          >
            Premium Ingredients
          </h3>
          <p className="text-gray-600 max-w-[220px] text-lg">
            We select only the finest almonds, chocolate and fruits to create rich authentic flavours.
          </p>
        </div>

        {/* Step 2 */}
        <div className="flex flex-col items-center">
          <img src="/Mac_Make_1.png" alt="Handcrafted Baking"
            className="w-48 h-48 object-cover rounded-full mb-6 ring-6 ring-[#EDE8E0] ring-offset-6 ring-offset-[#F4F5EF]" />
          <h3
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-3xl text-[#A64833] mb-4 transition-transform duration-300 hover:scale-110 cursor-pointer"
          >
            Handcrafted Baking
          </h3>
          <p className="text-gray-600 max-w-[220px] text-lg">
            Every macaron shell is carefully baked to achieve the delicate crisp exterior and soft interior.
          </p>
        </div>

        {/* Step 3 */}
        <div className="flex flex-col items-center">
          <img src="/Lem_Mac.jpg" alt="Perfect Balance"
            className="w-48 h-48 object-cover rounded-full mb-6 ring-6 ring-[#EDE8E0] ring-offset-6 ring-offset-[#F4F5EF]" />
          <h3
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-3xl text-[#A64833] mb-4 transition-transform duration-300 hover:scale-110 cursor-pointer"
          >
            Perfect Balance
          </h3>
          <p className="text-gray-600 max-w-[220px] text-lg">
            The filling and shell come together to create the signature melt-in-your-mouth experience.
          </p>
        </div>

      </div>

    </section>
  );
}