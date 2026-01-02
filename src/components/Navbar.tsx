import { useState } from 'react';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed w-full bg-black/70 backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <a href="#" className="text-white font-bold text-xl">
          Portfolio
        </a>

        {/* Menu Desktop */}
        <nav className="hidden md:flex gap-6 text-white">
          <a href="#home" className="hover:text-blue-500 transition">
            Home
          </a>
          <a href="#about" className="hover:text-blue-500 transition">
            About
          </a>
          <a href="#services" className="hover:text-blue-500 transition">
            Skills
          </a>
          <a href="#portfolio" className="hover:text-blue-500 transition">
            Portfolio
          </a>
          <a href="#contact" className="hover:text-blue-500 transition">
            Contact
          </a>
        </nav>

        {/* Hamburger Mobile */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setOpen(!open)} className="text-white text-2xl">
            {open ? '✖' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <nav className="md:hidden bg-black/90 flex flex-col text-white p-4 gap-4">
          <a href="#home" onClick={() => setOpen(false)}>
            Home
          </a>
          <a href="#about" onClick={() => setOpen(false)}>
            About
          </a>
          <a href="#services" onClick={() => setOpen(false)}>
            Skills
          </a>
          <a href="#portfolio" onClick={() => setOpen(false)}>
            Portfolio
          </a>
          <a href="#contact" onClick={() => setOpen(false)}>
            Contact
          </a>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
