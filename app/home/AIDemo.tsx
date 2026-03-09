'use client';

import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useLanguage } from '../context/LanguageContext';

export default function AIDemo() {
  const [sectionRef, isVisible] = useIntersectionObserver({ threshold: 0.3 });
  const { t, isRTL } = useLanguage();

  return (
    <section ref={sectionRef} className="py-24 relative">
      <div className="absolute right-0 top-1/3 w-72 h-72 bg-[rgb(var(--accent))] rounded-full opacity-[0.03] blur-3xl" />
      <div className="absolute left-0 bottom-1/3 w-64 h-64 bg-[rgb(var(--primary))] rounded-full opacity-[0.03] blur-3xl" />

      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="heading-1 mb-6">
            {t.aiDemo.title}
          </h2>
          <p className="body-large">
            {t.aiDemo.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {t.aiDemo.items.map((demo: any, index: number) => {
            const isFirstRow = index < 3;
            const animationDirection = isFirstRow ? 'booklet-open-right' : 'booklet-open-left';
            const baseDelay = isFirstRow ? 400 : 800;
            const staggerDelay = (index % 3) * 150;
            const totalDelay = baseDelay + staggerDelay;
            
            return (
              <div 
                key={index}
                className={`card hover-lift flex flex-col h-full p-6 sm:p-8 ${isRTL ? 'text-right' : 'text-left'} ${isVisible ? `animate-${animationDirection}` : 'opacity-0'}`}
                style={{ 
                  animationDelay: isVisible ? `${totalDelay}ms` : '0ms',
                  transformOrigin: isFirstRow ? 'left center' : 'right center'
                }}
              >
                <div className="flex items-center mb-4 sm:mb-6">
                  <h4 className="heading-2 text-lg sm:text-xl lg:text-2xl">{demo.title}</h4>
                </div>
                
                <div className="flex-1">
                  <p className="body-regular text-sm sm:text-base">{demo.desc}</p>
                </div>

                <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-[rgb(var(--muted))]">
                  <button className="text-[rgb(var(--primary))] hover:opacity-70 transition-opacity inline-flex items-center text-sm sm:text-base">
                    {t.aiDemo.cta}
                    <svg className={`w-3 h-3 sm:w-4 sm:h-4 ${isRTL ? 'mr-2 rotate-180' : 'ml-2'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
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
