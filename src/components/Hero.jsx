export default function Hero() {
  return (
    <section
      className="w-full h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: `radial-gradient(ellipse 180% 200% at center 90%, #FAFAF8 0%, #F8F7F4 15%, #F4F2ED 30%, #EEE9E2 50%, #E5DFD7 65%, #DAD4CB 80%, #CECABF 100%)`,
      }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400&display=swap');`}</style>

      <div className="relative flex items-center justify-center w-[75%]">
        
        <img 
          src="/Macarons.jpg" 
          alt="Macarons" 
          className="w-full h-auto object-contain mt-30" 
        />

        <div
          className="absolute flex flex-col items-center"
          style={{ top: "28%" }}
        >
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 400,
              fontSize: "clamp(1rem, 3vw, 2.5rem)",
              color: "#A64833",
              letterSpacing: "0.35em",
              marginBottom: "0.15em"
            }}
          >
            ARTISAN
          </p>

          <h1
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 400,
              fontSize: "clamp(2rem, 7vw, 6rem)",
              color: "#A64833",
              letterSpacing: "0.05em",
              lineHeight: "0.9"
            }}
          >
            MACARONS
          </h1>

        </div>

      </div>

    </section>
  );
}