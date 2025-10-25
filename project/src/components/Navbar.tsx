import { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-6 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'top-4' : 'top-6'
      }`}
    >
      <div
        className={`max-w-4xl mx-auto px-3 sm:px-4 transition-all duration-500 ${
          scrolled
            ? 'bg-black/95 backdrop-blur-xl border border-neutral-800 rounded-full shadow-2xl'
            : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between py-2 sm:py-3 px-2">
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 transition-opacity hover:opacity-80 focus:outline-none"
            aria-label="Scroll to top"
          >
            <img
              src="/images/logoz.png"
              alt="ZOBY CUSTOMS"
              className="h-12 sm:h-14 md:h-16 w-auto"
            />
          </button>

          <div className="hidden lg:flex items-center space-x-6 xl:space-x-10">
            <button
              onClick={() => scrollToSection('despre')}
              className="text-neutral-300 hover:text-platinum transition-colors duration-300 text-sm xl:text-base font-medium"
            >
              Despre Noi
            </button>
            <button
              onClick={() => scrollToSection('servicii')}
              className="text-neutral-300 hover:text-platinum transition-colors duration-300 text-sm xl:text-base font-medium"
            >
              Servicii
            </button>
            <button
              onClick={() => scrollToSection('galerie')}
              className="text-neutral-300 hover:text-platinum transition-colors duration-300 text-sm xl:text-base font-medium"
            >
              Galerie
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-neutral-300 hover:text-platinum transition-colors duration-300 text-sm xl:text-base font-medium"
            >
              Contact
            </button>
          </div>

          <a
            href="https://wa.me/40733562810"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex relative items-center space-x-2 bg-transparent border-2 border-silver hover:border-platinum text-off-white hover:text-platinum px-4 sm:px-5 lg:px-6 py-2 sm:py-2.5 rounded-full transition-all duration-300 font-medium text-xs sm:text-sm group"
          >
            <span className="relative z-10">Programează-te</span>
            <ArrowUpRight size={16} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white p-2 hover:text-platinum transition-colors"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-neutral-800 rounded-b-2xl overflow-hidden">
            <div className="flex flex-col space-y-1 py-4 px-4">
              <button
                onClick={() => scrollToSection('despre')}
                className="text-neutral-300 hover:text-platinum transition-colors duration-300 text-base font-medium py-3 text-left"
              >
                Despre Noi
              </button>
              <button
                onClick={() => scrollToSection('servicii')}
                className="text-neutral-300 hover:text-platinum transition-colors duration-300 text-base font-medium py-3 text-left"
              >
                Servicii
              </button>
              <button
                onClick={() => scrollToSection('galerie')}
                className="text-neutral-300 hover:text-platinum transition-colors duration-300 text-base font-medium py-3 text-left"
              >
                Galerie
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-neutral-300 hover:text-platinum transition-colors duration-300 text-base font-medium py-3 text-left"
              >
                Contact
              </button>
              <a
                href="https://wa.me/40733562810"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-transparent border-2 border-silver hover:border-platinum text-off-white hover:text-platinum px-6 py-3 rounded-full transition-all duration-300 font-medium text-sm mt-2"
              >
                <span>Programează-te</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
