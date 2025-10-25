import { Instagram, ExternalLink } from 'lucide-react';

const galleryImages = [
  {
    url: 'images/1.jpg',
    title: 'Montaj Lumini Ambientale',
  },
  {
    url: 'images/2.jpg',
    title: 'Montaj Lumini Ambientale',
  },
  {
    url: 'images/3.jpg',
    title: 'Montaj Lumini Ambientale',
  },
  {
    url: 'images/4.jpg',
    title: 'Montaj Lumini Ambientale',
  },
  {
    url: 'images/5.jpg',
    title: 'Montaj Lumini Ambientale',
  },
  {
    url: 'images/6.jpg',
    title: 'Montaj Lumini Ambientale',
  },
];

const INSTAGRAM_URL = 'https://www.instagram.com/zobycustoms/';

export default function Gallery() {
  return (
    <section id="galerie" className="py-12 sm:py-16 lg:py-24 bg-radial-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <p className="text-xs sm:text-sm uppercase tracking-widest text-neutral-500 mb-3 sm:mb-4 font-semibold">
            GALERIE
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 px-4">
            Vezi
            <span className="text-neutral-400"> Rezultatele</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto px-4">
            Fiecare mașină spune o poveste. Iată câteva dintre ale noastre.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 mb-10 sm:mb-12 lg:mb-16">
          {galleryImages.map((image, index) => (
            <a
              key={index}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer glass-card hover:border-platinum/30 hover:shadow-platinum-glow-md transition-all duration-300 hover:-translate-y-2"
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/60">
                <div className="flex items-center space-x-2 sm:space-x-3 bg-white/10 backdrop-blur-md px-4 sm:px-6 py-2 sm:py-3 rounded-full border border-silver/40 shadow-silver-glow">
                  <Instagram className="w-4 h-4 sm:w-5 sm:h-5 text-silver-light" />
                  <span className="text-white font-medium text-xs sm:text-base">Vezi pe Instagram</span>
                  <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 text-silver-light" />
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-white text-base sm:text-lg font-semibold">
                  {image.title}
                </h3>
              </div>
            </a>
          ))}
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-neutral-800"></div>
          </div>
          <div className="relative flex justify-center">
            <div className="bg-transparent px-6">
              <p className="text-neutral-400 text-sm sm:text-base lg:text-lg px-4">
                Urmărește-ne și vezi creațiile zilnice
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 lg:mt-12 flex justify-center px-4">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center space-x-3 sm:space-x-4 bg-neutral-900/50 hover:bg-neutral-900 border border-neutral-800 hover:border-neutral-600 rounded-xl sm:rounded-2xl px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6 transition-all duration-300 hover:scale-105 w-full sm:w-auto justify-center"
          >
            <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 group-hover:shadow-lg group-hover:shadow-pink-500/50 transition-shadow duration-300 flex-shrink-0">
              <Instagram className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div className="text-left">
              <p className="text-white font-semibold text-base sm:text-lg">Urmărește pe Instagram</p>
              <p className="text-neutral-400 text-xs sm:text-sm">@zobycustoms</p>
            </div>
            <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-500 group-hover:text-white transition-colors duration-300 flex-shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
