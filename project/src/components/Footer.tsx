import { Phone, MapPin, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-silver/10 py-10 sm:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 mb-8 sm:mb-10 lg:mb-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <button
              onClick={scrollToTop}
              className="mb-3 sm:mb-4 transition-opacity hover:opacity-80 focus:outline-none"
              aria-label="Scroll to top"
            >
              <img
                src="/images/logoz.png"
                alt="ZOBY CUSTOMS"
                className="h-16 sm:h-18 lg:h-20 w-auto"
              />
            </button>
            <p className="text-neutral-400 leading-relaxed text-sm sm:text-base">
              Specialiști în retrofit auto și personalizare, oferind soluții tehnice și estetice pentru transformarea completă a vehiculului tău.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold text-base sm:text-lg mb-3 sm:mb-4">Navigare</h3>
            <ul className="space-y-1.5 sm:space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('acasa')}
                  className="text-neutral-400 hover:text-platinum transition-colors duration-300 text-sm sm:text-base"
                >
                  Servicii
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('servicii')}
                  className="text-neutral-400 hover:text-platinum transition-colors duration-300 text-sm sm:text-base"
                >
                  Galerie
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('galerie')}
                  className="text-neutral-400 hover:text-platinum transition-colors duration-300 text-sm sm:text-base"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('faq')}
                  className="text-neutral-400 hover:text-platinum transition-colors duration-300 text-sm sm:text-base"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-base sm:text-lg mb-3 sm:mb-4">Contact</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a
                  href="tel:+40733562810"
                  className="flex items-center space-x-2 text-neutral-400 hover:text-platinum transition-colors duration-300 text-sm sm:text-base"
                >
                  <Phone size={16} className="sm:w-[18px] sm:h-[18px]" />
                  <span>0733 562 810</span>
                </a>
              </li>
              <li className="flex items-center space-x-2 text-neutral-400 text-sm sm:text-base">
                <MapPin size={16} className="sm:w-[18px] sm:h-[18px]" />
                <span>București–Otopeni</span>
              </li>
              <li className="flex items-center space-x-3 sm:space-x-4 pt-1 sm:pt-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-400 hover:text-platinum transition-colors duration-300"
                >
                  <Instagram size={20} className="sm:w-[22px] sm:h-[22px]" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-400 hover:text-platinum transition-colors duration-300"
                >
                  <Facebook size={20} className="sm:w-[22px] sm:h-[22px]" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-6 sm:pt-8 text-center text-neutral-500 text-xs sm:text-sm">
          © 2025 ZOBY CUSTOMS. Toate drepturile rezervate.
        </div>
      </div>
    </footer>
  );
}
