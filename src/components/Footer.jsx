export default function Footer() {
  return (
    <footer className="w-full bg-[#A64833] text-white py-16 px-8 flex flex-col items-center">

      {/* Logo */}
      <h2
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          letterSpacing: "0.25em"
        }}
        className="text-3xl mb-8"
      >
        MACARONIA
      </h2>

      {/* Divider */}
      <div className="w-24 h-px bg-white opacity-40 mb-10"></div>

      {/* Links */}
      <div
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          letterSpacing: "0.2em"
        }}
        className="flex gap-10 mb-8 text-sm"
      >
        <span className="cursor-pointer opacity-90 hover:opacity-100 hover:underline underline-offset-4">
          FLAVOURS
        </span>

        <span className="cursor-pointer opacity-90 hover:opacity-100 hover:underline underline-offset-4">
          ABOUT
        </span>

        <span className="cursor-pointer opacity-90 hover:opacity-100 hover:underline underline-offset-4">
          COLLECTION
        </span>

        <span className="cursor-pointer opacity-90 hover:opacity-100 hover:underline underline-offset-4">
          CONTACT
        </span>
      </div>

      {/* Social */}
      <div
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          letterSpacing: "0.2em"
        }}
        className="flex gap-8 mb-10 text-sm"
      >
        <span className="cursor-pointer opacity-80 hover:opacity-100 hover:underline underline-offset-4">
          INSTAGRAM
        </span>

        <span className="cursor-pointer opacity-80 hover:opacity-100 hover:underline underline-offset-4">
          FACEBOOK
        </span>
      </div>

      {/* Copyright */}
      <p className="text-xs opacity-70 tracking-wide">
        © 2026 Macaronia
      </p>

    </footer>
  );
}