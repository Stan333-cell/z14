import { ArrowRight, Phone, Mail } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 relative overflow-hidden bg-radial-darker">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Enhanced glowing orbs with silver tones */}
        <div className="absolute top-1/2 -translate-y-1/2 -right-16 sm:-right-32 w-40 h-40 sm:w-80 sm:h-80 bg-gradient-to-l from-silver/25 via-silver-light/15 to-transparent rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute top-1/2 -translate-y-1/2 -left-16 sm:-left-32 w-40 h-40 sm:w-80 sm:h-80 bg-gradient-to-r from-silver/20 via-silver-light/10 to-transparent rounded-full blur-2xl animate-pulse delay-700"></div>

        {/* Large animated orbs */}
        <div className="absolute top-5 left-5 sm:top-10 sm:left-10 w-16 h-16 sm:w-32 sm:h-32 bg-silver/15 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute top-1/4 right-10 sm:right-20 w-24 h-24 sm:w-48 sm:h-48 bg-silver-light/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-10 left-1/4 sm:bottom-20 w-32 h-32 sm:w-64 sm:h-64 bg-silver/12 rounded-full blur-3xl animate-pulse delay-500"></div>
        <div className="absolute bottom-5 right-5 sm:bottom-10 sm:right-10 w-20 h-20 sm:w-40 sm:h-40 bg-silver-light/8 rounded-full blur-2xl animate-pulse delay-700"></div>

        {/* Medium orbs */}
        <div className="absolute top-1/3 left-1/2 w-12 h-12 sm:w-24 sm:h-24 bg-silver/8 rounded-full blur-xl animate-pulse delay-300"></div>
        <div className="absolute bottom-1/3 right-1/3 w-14 h-14 sm:w-28 sm:h-28 bg-silver-light/10 rounded-full blur-xl animate-pulse delay-1200"></div>
        <div className="absolute top-2/3 left-1/3 w-10 h-10 sm:w-20 sm:h-20 bg-silver/6 rounded-full blur-lg animate-pulse delay-800"></div>

        {/* Small floating orbs */}
        <div className="hidden sm:block absolute top-16 right-1/4 w-3 h-3 bg-silver-light/50 rounded-full animate-pulse delay-200"></div>
        <div className="hidden sm:block absolute top-1/2 left-16 w-2 h-2 bg-silver/60 rounded-full animate-pulse delay-600"></div>
        <div className="hidden sm:block absolute bottom-1/4 left-1/2 w-4 h-4 bg-silver-light/40 rounded-full animate-pulse delay-900"></div>
        <div className="hidden sm:block absolute bottom-16 right-16 w-2 h-2 bg-silver/50 rounded-full animate-pulse delay-400"></div>
        <div className="hidden sm:block absolute top-1/3 right-1/2 w-3 h-3 bg-silver-light/45 rounded-full animate-pulse delay-1100"></div>

        {/* Tiny scattered dots */}
        <div className="hidden sm:block absolute top-24 left-1/3 w-1 h-1 bg-silver-light/70 rounded-full animate-pulse delay-100"></div>
        <div className="hidden sm:block absolute top-3/4 right-1/4 w-1 h-1 bg-silver/60 rounded-full animate-pulse delay-1300"></div>
        <div className="hidden sm:block absolute bottom-32 left-2/3 w-1 h-1 bg-silver-light/80 rounded-full animate-pulse delay-500"></div>
        <div className="hidden sm:block absolute top-40 right-1/3 w-1 h-1 bg-silver/60 rounded-full animate-pulse delay-800"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* CTA Card with border and enhanced visibility */}
          <div className="border-2 border-silver/30 rounded-2xl p-8 sm:p-10 lg:p-12 bg-gradient-to-br from-charcoal-dark/80 via-charcoal/70 to-charcoal-dark/80 backdrop-blur-sm shadow-silver-glow-lg relative overflow-hidden">
            {/* Inner glow effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-silver/5 via-transparent to-silver-light/5 rounded-2xl"></div>

            <div className="relative z-10 text-center">
              <div className="mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 sm:mb-6 leading-tight drop-shadow-[0_0_15px_rgba(200,200,200,0.3)]">
                  Transformă-ți visul
                  <span className="block bg-gradient-to-r from-silver-light via-white to-silver-light bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]">în realitate</span>
                </h2>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-2">
                  Alătură-te clienților mulțumiți care aleg serviciile noastre premium de construcție și amenajare.
                </p>
                <p className="text-gray-300 max-w-xl mx-auto mb-8 sm:mb-12 text-sm sm:text-base px-2">
                  Contactează-ne acum și descoperă cum putem aduce excelența în proiectul tău.
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center px-4">
                <button className="group bg-silver-glow hover:shadow-silver-glow-xl text-black px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-lg font-bold text-base sm:text-lg lg:text-xl transition-all duration-300 hover:scale-110 hover:-translate-y-2 flex items-center space-x-2 sm:space-x-3 w-full sm:w-auto justify-center shadow-silver-glow hover-lift">
                  <span>Obține Estimare</span>
                </button>
                <button className="group border-2 border-silver text-silver hover:bg-platinum/10 hover:border-platinum hover:shadow-platinum-glow-md hover:text-platinum px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-5 rounded-lg font-bold text-base sm:text-lg lg:text-xl transition-all duration-300 hover:scale-110 hover:-translate-y-2 flex items-center space-x-2 sm:space-x-3 w-full sm:w-auto justify-center hover-lift">
                  <span>Sună acum</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
