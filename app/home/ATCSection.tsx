'use client';

import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useLanguage } from '../context/LanguageContext';

export default function ATCSection() {
  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.3 });
  const { t, isRTL } = useLanguage();

  const statKeys = Object.keys(t.atc.stats);

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[rgb(var(--muted))]" />
      <div className="absolute right-0 top-1/4 w-64 h-64 border border-[rgb(var(--accent))] opacity-10 transform rotate-12" />
      <div className="absolute left-0 bottom-1/4 w-48 h-48 border border-[rgb(var(--primary))] opacity-10 transform -rotate-12" />

      <div className="relative container-custom">
        <div className={`max-w-3xl mx-auto text-center mb-16 ${isRTL ? 'text-right' : 'text-left'}`}>
          <h2 className="heading-1 mb-6 text-center">
            {t.atc.title}
            <span className="block text-[rgb(var(--secondary))] mt-2">{t.atc.subtitle}</span>
          </h2>
          <p className="body-large text-center">
            {t.atc.description}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 lg:gap-8 mb-16 sm:mb-20 lg:mb-24">
          {statKeys.map((key, index) => {
            const values = ["15,000+", "300+", "24/7", "450+", "4,500+", "150+"];
            return (
              <div key={index} className="text-center">
                <div className="text-xl sm:text-2xl font-light mb-1 sm:mb-2">{values[index]}</div>
                <div className="text-xs sm:text-sm text-[rgb(var(--secondary))] leading-tight">{(t.atc.stats as any)[key]}</div>
              </div>
            );
          })}
        </div>

        <div className="relative">
          <h3 className="heading-2 text-center mb-8 sm:mb-12">
            {t.atc.innovationTitle}
          </h3>
          
          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {t.atc.items.map((service: any, index: number) => {
              const isFirstRow = index < 3;
              const animationDirection = isFirstRow ? 'booklet-open-right' : 'booklet-open-left';
              const baseDelay = isFirstRow ? 200 : 600;
              const staggerDelay = (index % 3) * 150;
              const totalDelay = baseDelay + staggerDelay;
              
              return (
                <div 
                  key={index} 
                  className={`card hover-lift flex flex-col h-full ${isRTL ? 'text-right' : 'text-left'} ${isVisible ? `animate-${animationDirection}` : 'opacity-0'}`}
                  style={{ 
                    animationDelay: isVisible ? `${totalDelay}ms` : '0ms',
                    transformOrigin: isFirstRow ? 'left center' : 'right center'
                  }}
                >
                  <div className="flex-1">
                    <h4 className="heading-2 mb-4">{service.title}</h4>
                    <p className="body-regular">{service.desc}</p>
                  </div>
                  <div className="mt-6">
                    <a 
                      href="#"
                      className={`inline-flex items-center text-[rgb(var(--primary))] hover:opacity-70 transition-opacity ${isRTL ? 'flex-row-reverse' : ''}`}
                    >
                      <span>{service.link}</span>
                      <svg className={`w-4 h-4 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 border border-[rgb(var(--accent))] opacity-20" />
          <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-[rgb(var(--primary))] opacity-20" />
        </div>
      </div>

      <style jsx>{`
        @keyframes booklet-open-right {
          0% { transform: rotateY(-90deg) translateX(100%); opacity: 0; }
          100% { transform: rotateY(0deg) translateX(0%); opacity: 1; }
        }
        @keyframes booklet-open-left {
          0% { transform: rotateY(90deg) translateX(-100%); opacity: 0; }
          100% { transform: rotateY(0deg) translateX(0%); opacity: 1; }
        }
        .animate-booklet-open-right {
          animation: booklet-open-right 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
          opacity: 0;
        }
        .animate-booklet-open-left {
          animation: booklet-open-left 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
          opacity: 0;
        }
        @media (max-width: 768px) {
          .animate-booklet-open-right, .animate-booklet-open-left {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
          .card { opacity: 1 !important; }
        }
      `}</style>
    </section>
  );
}
