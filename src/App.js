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
          "Crafting intuitive designs with seamless code integration."
        </p>
      </header>

      {/* Bento Grid Main */}
      <main className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4 grid gap-4 auto-rows-[minmax(400px,auto)] sm:grid-cols-1 lg:grid-cols-2">
        
        {/* Radar Section */}
        <section id="about" className="bg-gray-900/80 rounded-2xl p-6 shadow-lg hover:shadow-teal-500/30 transition relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl font-semibold mb-6 text-teal-300">
              Where Design, Technology, and Usability Converge
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              My approach to web development is driven by a fusion of design
              aesthetics, visual effects, and seamless user experience, ensuring
              efficiency, accessibility, and universal usability for all users.
            </p>
          </div>

          {/* Radar Animation */}
          <div className="absolute bottom-0 left-0 right-0 flex items-end justify-center opacity-30">
            <div className="relative w-full h-48">
              {/* ครึ่งวงกลม */}
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="absolute border-t border-l border-r border-teal-400 rounded-t-full animate-pulse"
                  style={{
                    width: `${i * 80}px`,
                    height: `${i * 40}px`,
                    bottom: '0',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    animationDelay: `${i * 0.5}s`,
                    animationDuration: '3s'
                  }}
                />
              ))}
              
              {/* ไม้ปัดฝน Radar */}
              <div className="absolute bottom-0 left-1/2 w-80 h-60 -translate-x-1/2">
                <div 
                  className="absolute bottom-0 left-1/2 w-1 h-40 bg-gradient-to-t from-teal-400 to-transparent origin-bottom"
                  style={{
                    animation: 'sweep 4s linear infinite',
                    transformOrigin: 'bottom center'
                  }}
                />
              </div>

              {/* จุด Radar */}
              <div className="absolute bottom-4 left-1/4 w-2 h-2 bg-teal-400 rounded-full animate-ping" />
              <div className="absolute bottom-8 right-1/3 w-2 h-2 bg-green-400 rounded-full animate-ping" style={{ animationDelay: '1s' }} />
              <div className="absolute bottom-12 left-1/3 w-2 h-2 bg-blue-400 rounded-full animate-ping" style={{ animationDelay: '2s' }} />
              
              {/* Labels */}
              <div className="absolute bottom-6 left-1/4 text-xs text-teal-400 -translate-x-1/2">Performance</div>
              <div className="absolute bottom-10 right-1/3 text-xs text-green-400 translate-x-1/2">Security</div>
              <div className="absolute bottom-14 left-1/3 text-xs text-blue-400 -translate-x-1/2">Usability</div>
            </div>
          </div>

          <style jsx>{`
            @keyframes sweep {
              0% { transform: rotate(-90deg); }
              100% { transform: rotate(90deg); }
            }
          `}</style>
        </section>

        {/* Tech Stack Section */}
        <section id="about" className="bg-gray-900/80 rounded-2xl p-6 shadow-lg hover:shadow-teal-500/30 transition relative">
          <h2 className="text-2xl font-semibold mb-6 text-teal-300">
            My Tech Stack
          </h2>
          <p className="text-gray-300 leading-relaxed mb-6">
            The tools and technologies I use to build efficient and user-friendly websites.
          </p>

          {/* Tech Stack รายการ */}
          <div className="space-y-4">
            <div className="flex gap-2 mb-4">
              <button className="px-4 py-2 bg-teal-600 text-white text-sm rounded-lg">Full Stack</button>
              <button className="px-4 py-2 bg-gray-700 text-gray-300 text-sm rounded-lg hover:bg-gray-600 transition">Design Stack</button>
              <button className="px-4 py-2 bg-gray-700 text-gray-300 text-sm rounded-lg hover:bg-gray-600 transition">Learning Stack</button>
            </div>

            {/* Tech Grid */}
            <div className="grid grid-cols-5 gap-2">
              {/* 1 */}
              <div className="col-span-2 h-12 rounded border border-gray-600 bg-gray-800/50 flex items-center justify-center text-sm text-gray-300 hover:border-teal-400 hover:shadow-lg hover:shadow-teal-400/30 transition-all cursor-pointer">
                Tailwind
              </div>
              <div className="h-12 rounded border border-gray-600 bg-gray-800/50 flex items-center justify-center text-xs text-gray-300 hover:border-teal-400 hover:shadow-lg hover:shadow-teal-400/30 transition-all cursor-pointer">
                ThreeJS
              </div>
              <div className="col-span-2 h-12 rounded border border-gray-600 bg-gray-800/50 flex items-center justify-center text-sm text-gray-300 hover:border-teal-400 hover:shadow-lg hover:shadow-teal-400/30 transition-all cursor-pointer">
                NuxtJs
              </div>

              {/* 2 */}
              <div className="h-12 rounded border border-gray-600 bg-gray-800/50 flex items-center justify-center text-xs text-gray-300 hover:border-teal-400 hover:shadow-lg hover:shadow-teal-400/30 transition-all cursor-pointer">
                Storybook
              </div>
              <div className="h-12 rounded border border-gray-600 bg-gray-800/50 flex items-center justify-center text-xs text-gray-300 hover:border-teal-400 hover:shadow-lg hover:shadow-teal-400/30 transition-all cursor-pointer">
                UnoCSS
              </div>
              <div className="h-12 rounded border border-gray-600 bg-gray-800/50 flex items-center justify-center text-xs text-gray-300 hover:border-teal-400 hover:shadow-lg hover:shadow-teal-400/30 transition-all cursor-pointer">
                VueJs
              </div>
              <div className="col-span-2 h-12 rounded border border-gray-600 bg-gray-800/50 flex items-center justify-center text-sm text-gray-300 hover:border-teal-400 hover:shadow-lg hover:shadow-teal-400/30 transition-all cursor-pointer">
                AWS
              </div>

              {/*3 */}
              <div className="col-span-2 h-12 rounded border border-gray-600 bg-gray-800/50 flex items-center justify-center text-sm text-gray-300 hover:border-teal-400 hover:shadow-lg hover:shadow-teal-400/30 transition-all cursor-pointer">
                Express
              </div>
              <div className="h-12 rounded border border-gray-600 bg-gray-800/50 flex items-center justify-center text-xs text-gray-300 hover:border-teal-400 hover:shadow-lg hover:shadow-teal-400/30 transition-all cursor-pointer">
                Strapi
              </div>
              <div className="col-span-2 h-12 rounded border border-gray-600 bg-gray-800/50 flex items-center justify-center text-sm text-gray-300 hover:border-teal-400 hover:shadow-lg hover:shadow-teal-400/30 transition-all cursor-pointer">
                MongoDB
              </div>

              {/* 4 */}
              <div className="col-span-5 h-12 rounded border border-gray-600 bg-gray-800/50 flex items-center justify-center text-lg text-gray-300 hover:border-teal-400 hover:shadow-lg hover:shadow-teal-400/30 transition-all cursor-pointer">
                Javascript
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" className="bg-gray-900/80 rounded-2xl p-6 shadow-lg hover:shadow-teal-500/30 transition sm:col-span-1 lg:col-span-2">
          <h2 className="text-2xl font-semibold mb-3 text-teal-300">Portfolio</h2>
          <p className="text-gray-300 leading-relaxed">
            ตัวอย่างงานโปรเจกต์ที่ทำด้วย React, Flutter และ Node.js
          </p>
        </section>
      </main>

      {/* License */}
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