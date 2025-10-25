import { ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Hero() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="acasa"
      ref={ref as React.RefObject<HTMLElement>}
      className="relative min-h-screen h-screen flex items-center justify-center overflow-hidden bg-radial-dark"
    >
      {/* 🔹 Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-40"
        src="/videos/hero.mp4"  // <- change this to your actual video filename
        autoPlay
        loop
        muted
        playsInline
      />

      {/* 🔹 Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60 z-10" />

      {/* 🔹 Light blur orbs */}
      <div className="absolute inset-0 z-10 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/5 blur-[120px] rounded-full" />
      </div>

      {/* 🔹 Foreground content */}
      <div className={`relative z-20 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-20 sm:pt-0 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}>
        <div className={`inline-flex items-center space-x-2 bg-black/40 backdrop-blur-sm border border-platinum/20 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
        }`} style={{ transitionDelay: '200ms' }}>
          <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-platinum rounded-full animate-pulse"></div>
          <span className="text-xs sm:text-sm text-neutral-300 font-medium">Retrofit Premium • București</span>
        </div>

        <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-1 sm:mb-2 tracking-tight leading-tight transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: '300ms' }}>
          Artă automotivă
        </h1>
        <p className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-neutral-400 mb-6 sm:mb-8 tracking-tight leading-tight transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: '400ms' }}>
          dusă la perfecțiune
        </p>

        <p className={`text-base sm:text-lg md:text-xl lg:text-2xl text-neutral-300 mb-8 sm:mb-10 lg:mb-12 max-w-3xl mx-auto px-4 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: '500ms' }}>
          Retrofit & personalizare auto de top, semnat ZOBY CUSTOMS.
        </p>

        <div className={`flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: '600ms' }}>
          <button
            onClick={() => scrollToSection('servicii')}
            className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-silver-glow hover:shadow-silver-glow-lg text-black font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 flex items-center space-x-2 w-full sm:w-auto justify-center text-sm sm:text-base"
          >
            <span>Obține Estimare</span>
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>

          <button
            onClick={() => scrollToSection('galerie')}
            className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-transparent border-2 border-silver hover:border-platinum hover:shadow-platinum-glow-md hover:text-platinum text-off-white-light font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 flex items-center space-x-2 w-full sm:w-auto justify-center text-sm sm:text-base"
          >
            <span>Proiectele Noastre</span>
          </button>
        </div>
      </div>
    </section>
  );
}
