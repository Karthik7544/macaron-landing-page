import { useState, useEffect } from "react";

export default function Navbar() {
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < lastScrollY) {
        setVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setVisible(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-10 py-6 transition-transform duration-500"
      style={{
        transform: visible ? "translateY(0)" : "translateY(-100%)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        backgroundColor: "rgba(242, 242, 240, 0.4)",
        borderBottom: "1px solid rgba(166, 72, 51, 0.1)",
      }}
    >
      
      {/* Logo */}
      <div
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          letterSpacing: "0.15em",
          fontWeight: 700,
          fontSize: "1.2rem",
        }}
        className="text-[#A64833]"
      >
        MACARONIA
      </div>

      {/* Navigation Links */}
      <div
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          letterSpacing: "0.2em",
        }}
        className="flex items-center gap-10 text-[#A64833] text-sm"
      >
        {["FLAVOURS", "CRAFT", "ABOUT", "CONTACT"].map((item) => (
          <span
            key={item}
            className="cursor-pointer relative group"
            style={{ fontWeight: 500 }}
          >
            {item}
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#A64833] transition-all duration-300 group-hover:w-full" />
          </span>
        ))}
      </div>

      {/* Button */}
      <button
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          letterSpacing: "0.2em",
          fontWeight: 600,
          fontSize: "0.85rem",
        }}
        className="border border-[#A64833] text-[#A64833] px-7 py-2 hover:bg-[#A64833] hover:text-[#F2F2F0] transition duration-300"
      >
        ORDER
      </button>

    </nav>
  );
}