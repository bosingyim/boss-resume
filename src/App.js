import React, { useState } from "react";

const skills = ["React", "TailwindCSS", "Node.js", "Flutter", "Firebase", "Git"];
const testimonials = [
  { id: 1, text: "ทำงานเร็วและมืออาชีพมาก", by: "สมชาย", title: "Manager" },
  { id: 2, text: "Design UI สวยและใช้ง่ายมาก", by: "วิภา", title: "Lead Designer" }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="relative min-h-screen scroll-smooth">
      {/* Particle Background Effect (CSS-only) */}
      <div className="fixed inset-0 -z-10 bg-slate-800">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-slate-800 to-pink-900/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1)_0%,transparent_70%)]"></div>
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-gray-900/80 backdrop-blur-md z-50 shadow-md">
        <div className="relative max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="text-white font-bold text-xl">
            Noppadol
          </div>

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

          {/* Mobile Hamburger Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 text-gray-300 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`bg-current block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
                isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'
              }`}></span>
              <span className={`bg-current block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${
                isMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}></span>
              <span className={`bg-current block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${
                isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'
              }`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden bg-gray-900/95 backdrop-blur-md`}>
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

      {/* Header / Home */}
      <header id="home" className="text-center py-32 md:py-40 px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold mt-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          นพดล ยิ้ม
        </h1>
        <p className="text-lg md:text-xl text-purple-300 mt-2">Fullstack Developer | Flutter & React</p>
      </header>

      <main className="max-w-4xl mx-auto px-4 md:px-6 space-y-16">
        {/* About */}
        <section id="about" className="bg-white/5 rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-purple-500/20 transition">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-purple-300">👨‍💻 เกี่ยวกับฉัน</h2>
          <p className="text-gray-300 leading-relaxed">
            ผมเป็นนักพัฒนาเว็บและแอปที่ชอบสร้างสิ่งใหม่ ๆ ด้วย React และ Flutter
            มีความเชี่ยวชาญด้าน UI/UX และการออกแบบระบบ
          </p>
        </section>

        {/* Portfolio / Skills */}
        <section id="portfolio" className="bg-white/5 rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-purple-500/20 transition">
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-purple-300">🚀 ทักษะ</h2>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="bg-gradient-to-r from-purple-600 to-pink-600 px-3 md:px-4 py-2 rounded-full text-sm font-medium shadow hover:scale-105 transition-transform"
              >
                {skill}
              </span>
            ))}
          </div>

          <h2 className="text-2xl md:text-3xl font-semibold mt-8 mb-6 text-purple-300">💼 ประสบการณ์ทำงาน</h2>
          <div className="space-y-8">
            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="text-lg md:text-xl font-bold">Frontend Developer - ABC Company</h3>
              <p className="text-purple-300 text-sm">2022 - ปัจจุบัน</p>
              <p className="text-gray-300 mt-2">
                พัฒนาเว็บแอปด้วย React, TailwindCSS และเชื่อมต่อ API
              </p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="text-lg md:text-xl font-bold">Mobile Developer - XYZ Startup</h3>
              <p className="text-purple-300 text-sm">2020 - 2022</p>
              <p className="text-gray-300 mt-2">
                สร้างแอปด้วย Flutter, ทำระบบ Authentication และ Payment Gateway
              </p>
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-semibold mt-8 mb-6 text-purple-300">⭐ What People Are Saying</h2>
          <div className="space-y-6">
            {testimonials.map((t) => (
              <blockquote key={t.id} className="italic text-gray-300 border-l-4 border-purple-500 pl-4">
                "{t.text}"
                <footer className="mt-2 text-sm text-purple-200">— {t.by}, {t.title}</footer>
              </blockquote>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-white/5 rounded-2xl p-6 md:p-8 text-center shadow-lg hover:shadow-purple-500/20 transition">
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-purple-300">📬 ติดต่อ</h2>
          <p className="text-gray-300 break-all">📧 nopadol@example.com</p>
          <p className="text-gray-300">📞 081-234-5678</p>
        </section>
      </main>

      {/* Footer */}
      <footer className="text-center py-8 mt-16 border-t border-purple-600 text-sm text-purple-300 px-4">
        © 2025 นพดล ยิ้ม - Resume Website
      </footer>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={closeMenu}
        ></div>
      )}
    </div>
  );
}