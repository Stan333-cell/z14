import { Wrench, Volume2, Sparkles, ArrowRight, Check } from 'lucide-react';
import { useScrollAnimation, useStaggeredScrollAnimation } from '../hooks/useScrollAnimation';

const services = [
  {
    icon: Wrench,
    title: 'Diagnoză Auto',
    description: 'Verificare completă a sistemelor electronice și mecanice. Identificare rapidă, soluții precise.',
    image: 'images/diagnosis.jpg',
    details: [
      'Scanare completă OBD2 și diagnosticare erori',
      'Verificare componente mecanice și electrice',
      'Rapoarte detaliate cu recomandări'
    ]
  },
  {
    icon: Volume2,
    title: 'Sisteme Audio',
    description: 'Instalare și calibrare de sisteme audio high-end, sunet curat și echilibrat, adaptat mașinii tale.',
    image: 'images/audio.jpg',
    details: [
      'Instalare amplificatoare, subwoofer-uri și difuzoare premium',
      'Calibrare DSP pentru acustică perfectă',
      'Izolare fonică și cablaj profesional'
    ]
  },
  {
    icon: Sparkles,
    title: 'Lumini Ambientale & Plafon Înstelat',
    description: 'Transformă interiorul mașinii într-o experiență unică cu lumini ambientale RGB și plafon înstelat personalizat.',
    image: 'images/stelute.jpg',
    details: [
      'LED RGB controlabile prin aplicație',
      'Plafon înstelat cu fibră optică',
      'Sincronizare cu muzică și efecte personalizate'
    ]
  },
];

export default function Services() {
  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: servicesRef, visibleItems: servicesVisible } = useStaggeredScrollAnimation(services.length, { threshold: 0.2 });
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation({ threshold: 0.3 });

  return (
    <section id="servicii" ref={sectionRef as React.RefObject<HTMLElement>} className="py-12 sm:py-16 lg:py-24 bg-radial-darker relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className={`text-center mb-10 sm:mb-12 lg:mb-16 transition-all duration-1000 ${
          sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <p className={`text-xs sm:text-sm uppercase tracking-widest text-neutral-500 mb-4 sm:mb-6 font-semibold transition-all duration-700 ${
            sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`} style={{ transitionDelay: '200ms' }}>SERVICIILE NOASTRE</p>
          <h2 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4 px-4 transition-all duration-1000 ${
            sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '300ms' }}>
            Experiențe la care
            <span className="text-neutral-400"> excelăm</span>
          </h2>
          <div className={`w-24 h-1 silver-divider mx-auto transition-all duration-700 ${
            sectionVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`} style={{ transitionDelay: '400ms' }} />
        </div>

        <div ref={servicesRef as React.RefObject<HTMLDivElement>} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 mb-10 sm:mb-12 lg:mb-16">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group glass-card hover:border-platinum/30 hover:shadow-platinum-glow-md overflow-hidden transition-all duration-700 hover:scale-[1.02] hover:-translate-y-2 ${
                servicesVisible[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <div className="relative h-64 sm:h-72 lg:h-80 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/95 to-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-4 sm:p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                    <h4 className="text-white text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-center">Ce include:</h4>
                    <ul className="space-y-3">
                      {service.details.map((detail, index) => (
                        <li
                          key={index}
                          className="flex items-start space-x-2 sm:space-x-3 text-neutral-300 text-xs sm:text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                          style={{ transitionDelay: `${150 + index * 100}ms` }}
                        >
                          <Check className="w-4 h-4 sm:w-5 sm:h-5 text-silver-light flex-shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="bg-silver/20 backdrop-blur-sm border border-silver/50 rounded-full p-2 sm:p-3">
                    <service.icon className="text-silver-light w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 lg:p-6 transform translate-y-0 group-hover:translate-y-full group-hover:opacity-0 transition-all duration-500">
                  <service.icon className="text-neutral-400 w-10 h-10 sm:w-12 sm:h-12 mb-2 sm:mb-3" />
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1.5 sm:mb-2">
                    {service.title}
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div ref={ctaRef as React.RefObject<HTMLDivElement>} className="relative py-10 sm:py-12 lg:py-16 text-center">
          <div className="max-w-3xl mx-auto px-4">
            <h3 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight transition-all duration-1000 ${
              ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`} style={{ transitionDelay: '200ms' }}>
              Fiecare mașină este unică.
            </h3>
            <p className={`text-lg sm:text-xl md:text-2xl text-neutral-400 mb-6 sm:mb-8 lg:mb-10 transition-all duration-1000 ${
              ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`} style={{ transitionDelay: '400ms' }}>
              Noi o transformăm într-o experiență care te reprezintă.
            </p>
            <a
              href="#contact"
              className={`inline-flex items-center space-x-2 bg-transparent border-2 border-silver hover:border-platinum hover:shadow-platinum-glow-md hover:text-platinum text-off-white-light font-semibold px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-xl transition-all duration-1000 hover:scale-105 hover:-translate-y-2 text-sm sm:text-base ${
                ctaVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '600ms' }}
            >
              <span>Contactează-ne</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
