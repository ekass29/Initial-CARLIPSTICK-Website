import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 bg-black border-b border-zinc-800">
      <div className="max-w-[1600px] mx-auto px-6">
        <div className="flex items-center justify-between h-20">

          {/* Brand */}
          <div
            onClick={() => scrollToSection("hero")}
            className="cursor-pointer text-3xl md:text-4xl font-black"
          >
            <span className="text-red-600">CAR</span>
            <span className="text-white">LIPSTICK</span>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-8 text-white">

            <li
              className="cursor-pointer hover:text-red-500"
              onClick={() => scrollToSection("hero")}
            >
              Home
            </li>

            <li
              className="cursor-pointer hover:text-red-500"
              onClick={() => scrollToSection("products")}
            >
              Products
            </li>

            <li
              className="cursor-pointer hover:text-red-500"
              onClick={() => scrollToSection("about")}
            >
              About
            </li>

            <li
              className="cursor-pointer hover:text-red-500"
              onClick={() => scrollToSection("testimonials")}
            >
              Reviews
            </li>

            <li
              className="cursor-pointer hover:text-red-500"
              onClick={() => scrollToSection("gallery")}
            >
              Gallery
            </li>

            <li
              className="cursor-pointer hover:text-red-500"
              onClick={() => scrollToSection("contact")}
            >
              Contact
            </li>

          </ul>

          {/* Mobile Button */}
          <button
            className="lg:hidden text-white text-3xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden pb-6">
            <ul className="flex flex-col gap-4 text-white">

              <li onClick={() => scrollToSection("hero")}>Home</li>
              <li onClick={() => scrollToSection("products")}>Products</li>
              <li onClick={() => scrollToSection("about")}>About</li>
              <li onClick={() => scrollToSection("testimonials")}>
                Reviews
              </li>
              <li onClick={() => scrollToSection("gallery")}>
                Gallery
              </li>
              <li onClick={() => scrollToSection("contact")}>
                Contact
              </li>

            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}