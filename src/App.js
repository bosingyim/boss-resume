import React, { useState } from "react";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="relative min-h-screen scroll-smooth">
      {/* Background */}
      <div className="fixed inset-0 -z-10 bg-slate-900">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-slate-900 to-pink-900/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1)_0%,transparent_70%)]"></div>
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-gray-900/80 backdrop-blur-md z-50 shadow-md">
        <div className="relative mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-white font-bold text-xl">Noppadol</div>

          {/* Desktop Menu */}
         <div className="hidden lg:flex gap-x-12">
            <a href="#home" className="text-gray-300 hover:text-green-400 transition">Home</a>
            <a href="#about" className="text-gray-300 hover:text-green-400 transition">About</a>
            <a href="#portfolio" className="text-gray-300 hover:text-green-400 transition">Portfolio</a>
            <a href="#contact" className="text-gray-300 hover:text-green-400 transition">Contact</a>
          </div>

          {/* Desktop Buttons */}
          <div className="hidden lg:flex gap-4">
            <a
              href="/Transcript.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 border border-gray-500 text-gray-200 rounded-lg hover:bg-gray-800 transition"
            >
              View Transcript
            </a>
            <a
              href="mailto:bosingyim@hotmail.com"
              className="px-4 py-2 rounded-lg text-white bg-gradient-to-r from-teal-400 to-green-500 hover:from-teal-500 hover:to-green-600 transition"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 text-gray-300 hover:text-white focus:outline-none z-50"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span
                className={`bg-current block transition-all h-0.5 w-6 rounded-sm ${
                  isMenuOpen ? "rotate-45 translate-y-1" : "-translate-y-0.5"
                }`}
              ></span>
              <span
                className={`bg-current block transition-all h-0.5 w-6 rounded-sm my-0.5 ${
                  isMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              ></span>
              <span
                className={`bg-current block transition-all h-0.5 w-6 rounded-sm ${
                  isMenuOpen ? "-rotate-45 -translate-y-1" : "translate-y-0.5"
                }`}
              ></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden transition-all duration-300 ease-in-out z-40 ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          } overflow-hidden bg-gray-900/95 backdrop-blur-md`}
        >
          <div className="px-6 py-4 space-y-4">
            <a 
              href="#home" 
              onClick={closeMenu}
              className="block text-gray-300 hover:text-green-400 transition py-2"
            >
              Home
            </a>
            <a 
              href="#about" 
              onClick={closeMenu}
              className="block text-gray-300 hover:text-green-400 transition py-2"
            >
              About
            </a>
            <a 
              href="#portfolio" 
              onClick={closeMenu}
              className="block text-gray-300 hover:text-green-400 transition py-2"
            >
              Portfolio
            </a>
            <a 
              href="#contact" 
              onClick={closeMenu}
              className="block text-gray-300 hover:text-green-400 transition py-2"
            >
              Contact
            </a>
            
             {/* Mobile Buttons */}
            <div className="pt-4 border-t border-gray-700 space-y-3">
              <a
                href="/Transcript.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center px-4 py-2 border border-gray-500 text-gray-200 rounded-lg hover:bg-gray-800 transition"
              >
                View Transcript
              </a>
              <a
                href="mailto:bosingyim@hotmail.com"
                className="block w-full text-center px-4 py-2 rounded-lg text-white bg-gradient-to-r from-teal-400 to-green-500 hover:from-teal-500 hover:to-green-600 transition"
              >
                Hire Me
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header id="home" className="text-center py-32 md:py-40 px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold mt-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Front End Developer & UI/UX Designer
        </h1>
        <p className="text-lg md:text-xl text-purple-300 mt-2">
          “Crafting intuitive designs with seamless code integration.”
        </p>
      </header>

      {/* Bento Grid Main */}
      <main className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4 grid gap-4 auto-rows-[minmax(300px,auto)] sm:grid-cols-1 lg:grid-cols-2">
        {/* Radar Section */}
        <section header id="about" className="bg-gray-900/80 rounded-2xl p-6 shadow-lg hover:shadow-teal-500/30 transition">
          <h2 className="text-2xl font-semibold mb-3 text-teal-300">
            Where Design, Technology, and Usability Converge
          </h2>
          <p className="text-gray-300 leading-relaxed">
            My approach to web development is driven by a fusion of design
            aesthetics, visual effects, and seamless user experience, ensuring
            efficiency, accessibility, and universal usability for all users.
          </p>
        </section>

        {/* Tech Stack Section */}
        <section header id="home" className="bg-gray-900/80 rounded-2xl p-6 shadow-lg hover:shadow-teal-500/30 transition">
          <h2 className="text-2xl font-semibold mb-3 text-teal-300">
            My Tech Stack
          </h2>
          <p className="text-gray-300 leading-relaxed">
            The tools and technologies I use to build efficient and user-friendly
            websites.
          </p>
        </section>

        {/* Portfolio Section */}
        <section header id="portfolio" className="bg-gray-900/80 rounded-2xl p-6 shadow-lg hover:shadow-teal-500/30 transition sm:col-span-1 lg:col-span-2">
          <h2 className="text-2xl font-semibold mb-3 text-teal-300">Portfolio</h2>
          <p className="text-gray-300 leading-relaxed">
            ตัวอย่างงานโปรเจกต์ที่ทำด้วย React, Flutter และ Node.js
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="text-center py-8 mt-16 border-t border-purple-600 text-sm text-purple-300 px-4">
        © 2025 นพดล ยิ้ม - Resume Website
      </footer>

      {/* Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={closeMenu}
        ></div>
      )}
    </div>
  );
}
