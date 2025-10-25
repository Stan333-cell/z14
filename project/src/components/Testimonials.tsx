import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: 'Instalarea plafonului înstelat și a luminilor ambientale a transformat complet interiorul BMW-ului meu. Polish-ul în 2 pași și ceramica pe caroserie sunt incredibile! Chiar de la zgârieturi la WOW!',
    name: 'Mihai Georgescu',
    location: 'București, Romania',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
    verified: true,
  },
  {
    quote: 'Retapițarea plafonului și ceramica pe piele au făcut interiorul să arate ca nou. Atenția la detalii este impresionantă. Recomand cu încredere!',
    name: 'Ana Popescu',
    location: 'București, Romania',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    verified: true,
  },
  {
    quote: 'Revopsitul scaunului șofer a fost perfect executat. Echipa de la ZOBY CUSTOMS sunt adevărați profesioniști. Rezultatul a depășit așteptările!',
    name: 'Cristian Marinescu',
    location: 'București, Romania',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200',
    verified: true,
  },
];

const GOOGLE_REVIEWS_URL = 'https://g.page/r/YOUR_GOOGLE_BUSINESS_ID/review';

export default function Testimonials() {
  return (
    <section id="testimoniale" className="py-12 sm:py-16 lg:py-24 bg-radial-darker">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-12 lg:mb-16">
          <p className="text-xs sm:text-sm uppercase tracking-widest text-neutral-500 mb-4 sm:mb-6 font-semibold">TESTIMONIALE</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 px-4">
            Ce spun <span className="text-neutral-400">clienții noștri</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-neutral-400 max-w-3xl mx-auto px-4">
            Nu ne lua doar pe cuvânt. Iată impresiile celor care ne-au ales și au rămas pe deplin mulțumiți.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10 lg:mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="glass-card p-5 sm:p-6 lg:p-8 hover:border-platinum/30 hover:shadow-platinum-glow-md transition-all duration-300 hover:-translate-y-2"
            >
              <div className="flex items-start space-x-3 sm:space-x-4 mb-4 sm:mb-6">
                <div className="relative flex-shrink-0">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full object-cover border-2 border-neutral-700"
                  />
                  {testimonial.verified && (
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-silver-light rounded-full flex items-center justify-center border-2 border-neutral-900">
                      <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-semibold text-base sm:text-lg">{testimonial.name}</h3>
                  <p className="text-neutral-500 text-xs sm:text-sm">{testimonial.location}</p>
                </div>
              </div>

              <div className="flex space-x-1 mb-3 sm:mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-gold text-gold" />
                ))}
              </div>

              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed italic">
                "{testimonial.quote}"
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-center px-4">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-neutral-600 rounded-full px-4 sm:px-6 py-3 transition-all duration-300 hover:scale-105 shadow-lg"
          >
            <div className="flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 flex-shrink-0">
              <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            </div>
            <span className="text-white font-semibold text-sm sm:text-base">Google Reviews</span>
            <div className="flex items-center space-x-0.5 sm:space-x-1 flex-shrink-0">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-500 text-yellow-500" />
              ))}
            </div>
            <span className="text-white font-bold text-sm sm:text-base">4.9</span>
            <span className="text-neutral-400 text-xs sm:text-sm whitespace-nowrap">(127 reviews)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
