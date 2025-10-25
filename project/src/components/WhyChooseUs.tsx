import { CheckCircle } from 'lucide-react';
import { useScrollAnimation, useStaggeredScrollAnimation } from '../hooks/useScrollAnimation';

export default function WhyChooseUs() {
  const features = [
    'Experiență peste 5 ani în personalizări auto',
    'Echipamente profesionale și materiale premium',
    'Servicii rapide, precise și garantate',
    'Consultanță gratuită și suport post-instalare',
    'Excelență în fiecare personalizare',
    'Transformăm vehiculele cu precizie și dedicare'
  ];

  const statistics = [
    { number: '5', label: 'Ani Experiență' },
    { number: '800+', label: 'Clienți Mulțumiți' },
    { number: '100%', label: 'Satisfacție Garantată' },
  ];

  const { ref: sectionRef, isVisible: sectionVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: featuresRef, visibleItems: featureVisibleItems } = useStaggeredScrollAnimation(features.length, { threshold: 0.3 });
  const { ref: statsRef, visibleItems: statsVisibleItems } = useStaggeredScrollAnimation(statistics.length, { threshold: 0.3 });
  const { ref: videoRef, isVisible: videoVisible } = useScrollAnimation({ threshold: 0.3 });

  return (
    <section id="despre" ref={sectionRef as React.RefObject<HTMLElement>} className="relative py-12 sm:py-16 lg:py-24 overflow-hidden bg-radial-darker">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(45deg, transparent 48%, rgba(115, 115, 115, 0.1) 49%, rgba(115, 115, 115, 0.1) 51%, transparent 52%)`,
            backgroundSize: '20px 20px',
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 xl:gap-20 items-center">
          {/* 🔹 Left side with background video */}
          <div ref={videoRef as React.RefObject<HTMLDivElement>} className={`relative z-10 transition-all duration-1000 ${
            videoVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`}>
            <div className="relative rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden shadow-2xl mb-4 sm:mb-6 lg:mb-8 xl:mb-10">
              <div className="relative w-full h-56 sm:h-72 md:h-80 lg:h-96 xl:h-[600px] bg-black">
                {/* 🔸 Background video */}
                <video
                  className="absolute inset-0 w-full h-full object-cover opacity-80"
                  src="/videos/why.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/30" />
              </div>

              <div className="absolute top-2 left-2 sm:top-3 sm:left-3 lg:top-4 lg:left-4 xl:top-6 xl:left-6 bg-white/90 backdrop-blur-sm rounded-full px-2.5 py-1 sm:px-3 sm:py-1 lg:px-4 lg:py-2">
                <span className="font-semibold text-black text-[10px] sm:text-xs lg:text-sm">Procesul Nostru</span>
              </div>
            </div>

            {/* Stats cards */}
            <div ref={statsRef as React.RefObject<HTMLDivElement>} className="grid grid-cols-3 gap-2 sm:gap-3 lg:gap-4 xl:gap-6">
              {statistics.map((stat, index) => (
                <div
                  key={index}
                  className={`glass-card p-2 sm:p-3 lg:p-4 xl:p-6 text-center hover:shadow-platinum-glow-md hover:border-platinum/30 transition-all duration-300 hover:-translate-y-2 ${
                    statsVisibleItems[index] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="font-bold text-base sm:text-lg lg:text-xl xl:text-2xl text-neutral-300 mb-0.5 sm:mb-1 lg:mb-2">
                    {stat.number}
                  </div>
                  <div className="text-neutral-500 text-[10px] sm:text-xs lg:text-sm leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 🔹 Right side content */}
          <div className={`relative z-10 transition-all duration-1000 ${
            sectionVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          }`}>
            <p className={`text-xs sm:text-sm uppercase tracking-widest text-neutral-500 mb-4 sm:mb-6 font-semibold transition-all duration-700 ${
              sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`} style={{ transitionDelay: '200ms' }}>
              DE CE SĂ NE ALEGI
            </p>
            <h2 className={`font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-4 sm:mb-6 lg:mb-8 leading-tight text-white transition-all duration-1000 ${
              sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`} style={{ transitionDelay: '300ms' }}>
              Nu este doar personalizare.{' '}
              <span className="text-neutral-400">Este artă automotivă.</span>
            </h2>

            <p className={`text-sm sm:text-base lg:text-lg xl:text-xl text-neutral-400 mb-6 sm:mb-8 lg:mb-10 xl:mb-12 leading-relaxed transition-all duration-1000 ${
              sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`} style={{ transitionDelay: '400ms' }}>
              ZOBY CUSTOMS s-a născut din pasiunea pentru automobile și dorința de a oferi
              servicii de personalizare care depășesc așteptările. Cu o echipă de specialiști
              dedicați și utilizând cele mai avansate tehnici din industrie, transformăm
              fiecare vehicul într-o operă de artă.
            </p>

            <div ref={featuresRef as React.RefObject<HTMLDivElement>} className="space-y-2 sm:space-y-3 lg:space-y-4 mb-4 sm:mb-6 lg:mb-8 xl:mb-10">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`flex items-start transition-all duration-700 ${
                    featureVisibleItems[index]
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 -translate-x-4'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-silver-light mr-2 sm:mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-neutral-300 text-xs sm:text-sm lg:text-base">{feature}</span>
                </div>
              ))}
            </div>

            <a
              href="https://wa.me/40733562810"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-block w-full sm:w-auto bg-transparent border-2 border-silver hover:border-platinum hover:shadow-platinum-glow-md hover:text-platinum text-off-white-light font-semibold px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-xl transition-all duration-1000 hover:scale-105 hover:-translate-y-2 text-xs sm:text-sm lg:text-base text-center ${
                sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '800ms' }}
            >
              Despre Noi
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
