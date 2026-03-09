'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export default function AboutUs() {
  const { t, isRTL } = useLanguage();

  return (
    <div className="py-12 sm:py-16 relative">
      {/* Background Accent */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="absolute right-0 top-1/4 w-32 h-32 sm:w-48 sm:h-48 border border-[rgb(var(--accent))]" 
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        viewport={{ once: true }}
        className="absolute left-0 bottom-1/4 w-24 h-24 sm:w-32 sm:h-32 border border-[rgb(var(--primary))]" 
      />

      <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
        {/* Left Column - About Us and Mission Container */}
        <motion.div 
          initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className={`space-y-8 sm:space-y-12 ${isRTL ? 'text-right' : 'text-left'}`}
        >
          <div>
            <h2 className="heading-1 mb-4 sm:mb-6">
              {t.about.title}
            </h2>
            <div className="space-y-4 sm:space-y-6">
              <p className="body-regular text-sm sm:text-base">
                {t.about.p1}
              </p>
              <p className="body-regular text-sm sm:text-base">
                {t.about.p2}
              </p>
            </div>
          </div>

          <div>
            <h3 className="heading-2 mb-3 sm:mb-4">{t.about.missionTitle}</h3>
            <p className="body-regular text-sm sm:text-base">
              {t.about.missionText}
            </p>
          </div>
        </motion.div>

        {/* Right Column - Leadership Container */}
        <motion.div 
          initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className={`card p-6 sm:p-8 lg:p-10 space-y-4 sm:space-y-6 ${isRTL ? 'text-right' : 'text-left'}`}
          >
            <div className={`flex items-center space-x-3 sm:space-x-4 mb-6 sm:mb-8 ${isRTL ? 'flex-row-reverse space-x-reverse' : 'flex-row'}`}>
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[rgb(var(--accent))] opacity-10" />
              <div>
                <h3 className="heading-2 text-lg sm:text-xl lg:text-2xl">{t.about.leadershipTitle}</h3>
                <p className="text-[rgb(var(--secondary))] text-sm sm:text-base">{t.about.leadershipSub}</p>
              </div>
            </div>
            
            <p className="body-regular text-sm sm:text-base">
              {t.about.leadershipBio}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6 pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-[rgb(var(--muted))]">
              <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
                <div className="text-xl sm:text-2xl font-light mb-1">20+</div>
                <div className="text-xs sm:text-sm text-[rgb(var(--secondary))]">{t.about.stats.exp}</div>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
                <div className="text-xl sm:text-2xl font-light mb-1">15+</div>
                <div className="text-xs sm:text-sm text-[rgb(var(--secondary))]">{t.about.stats.countries}</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Decorative Elements */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 0.2, scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            viewport={{ once: true }}
            className="absolute -top-4 -right-4 w-24 h-24 border border-[rgb(var(--accent))]" 
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 0.2, scale: 1 }}
            transition={{ duration: 1, delay: 1 }}
            viewport={{ once: true }}
            className="absolute -bottom-4 -left-4 w-32 h-32 border border-[rgb(var(--primary))]" 
          />
        </motion.div>
      </div>
    </div>
  );
}
