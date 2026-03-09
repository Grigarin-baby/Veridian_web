'use client';

import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useLanguage } from '../context/LanguageContext';

export default function ResourceAugmentation() {
  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.3 });
  const { t, isRTL } = useLanguage();

  return (
    <section ref={sectionRef} className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[rgb(var(--muted))]" />
      <div className="absolute right-0 top-1/3 w-96 h-96 bg-[rgb(var(--accent))] rounded-full opacity-[0.03] blur-3xl" />
      <div className="absolute left-0 bottom-1/3 w-80 h-80 bg-[rgb(var(--primary))] rounded-full opacity-[0.03] blur-3xl" />

      <div className="relative container-custom">
        <div className={`max-w-3xl ${isRTL ? 'text-right' : 'text-left'}`}>
          <h2 className="heading-1 mb-6">
            {t.resource.title}
            <span className="text-[rgb(var(--secondary))]">{t.resource.subtitle}</span>
          </h2>
          <p className="body-large mb-16">
            {t.resource.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {t.resource.items.map((service: any, index: number) => (
            <div 
              key={index}
              className={`card hover-lift transition-all duration-1000 p-6 sm:p-8 ${isRTL ? 'text-right' : 'text-left'} ${isVisible ? 'animate-slideInFromBottom' : 'opacity-0 translate-y-32'}`}
              style={{ 
                transitionDelay: isVisible ? `${200 + (index * 150)}ms` : '0ms'
              }}
            >
              <div className={`flex items-center mb-4 sm:mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-sm bg-[rgb(var(--accent))] opacity-10 ${isRTL ? 'ml-3 sm:ml-4' : 'mr-3 sm:mr-4'}`} />
                <h4 className="heading-2 text-lg sm:text-xl lg:text-2xl">{service.title}</h4>
              </div>
              
              <p className="body-regular text-sm sm:text-base">{service.desc}</p>

              <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-[rgb(var(--muted))]">
                <button className={`text-[rgb(var(--primary))] hover:opacity-70 transition-opacity inline-flex items-center text-sm sm:text-base ${isRTL ? 'flex-row-reverse' : ''}`}>
                  {t.resource.cta}
                  <svg className={`w-3 h-3 sm:w-4 sm:h-4 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="absolute -top-4 -right-4 w-24 h-24 border border-[rgb(var(--accent))] opacity-20" />
        <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-[rgb(var(--primary))] opacity-20" />
      </div>

      <style jsx>{`
        @keyframes slideInFromBottom {
          0% { opacity: 0; transform: translateY(100px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-slideInFromBottom {
          animation: slideInFromBottom 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }
      `}</style>
    </section>
  );
}
