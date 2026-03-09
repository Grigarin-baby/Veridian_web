'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const { t, isRTL } = useLanguage();

  return (
    <div className="relative min-h-[100vh] flex items-center">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.03 }}
          transition={{ duration: 1.5 }}
          className="absolute top-1/2 right-1/4 w-[300px] h-[300px] bg-[rgb(var(--accent))] rounded-full blur-3xl"
        />
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.03 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="absolute bottom-1/4 left-1/3 w-[250px] h-[250px] bg-[rgb(var(--primary))] rounded-full blur-3xl"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`space-y-8 ${isRTL ? 'text-right' : 'text-left'}`}
          >
            {/* Main Heading */}
            <h1 className="display-text">
              <motion.span 
                initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-[rgb(var(--primary))]"
              >
                {t.hero.engineer}
              </motion.span>
              <br />
              <motion.span 
                initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-[rgb(var(--secondary))]"
              >
                {t.hero.theFuture}
              </motion.span>
              <br />
              <motion.span
                initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                {t.hero.withVerdian}
              </motion.span>
            </h1>

            {/* Subheading */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="body-large max-w-xl"
            >
              {t.hero.subheading}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="#contact" className="btn-primary w-full sm:w-auto text-center justify-center">
                  {t.hero.startProject}
                  <svg className={`ml-2 w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="#services" className="btn-secondary w-full sm:w-auto text-center justify-center">
                  {t.hero.exploreServices}
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Column - Stats */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:gap-8 xl:gap-12">
              {[
                { number: "150+", text: t.hero.stats.clients, delay: 0.2 },
                { number: "98%", text: t.hero.stats.successRate, delay: 0.4 },
                { number: "15+", text: t.hero.stats.experience, delay: 0.6 },
                { number: "30+", text: t.hero.stats.awards, delay: 0.8 }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: stat.delay }}
                  whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                  className="card p-4 sm:p-6 lg:p-8"
                >
                  <div className="text-2xl sm:text-3xl font-light mb-2">{stat.number}</div>
                  <div className="body-regular text-sm sm:text-base">{stat.text}</div>
                </motion.div>
              ))}
            </div>
            
            {/* Decorative Elements */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.2, scale: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="absolute -top-4 -right-4 w-24 h-24 border border-[rgb(var(--accent))]"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 0.2, scale: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="absolute -bottom-4 -left-4 w-32 h-32 border border-[rgb(var(--primary))]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
