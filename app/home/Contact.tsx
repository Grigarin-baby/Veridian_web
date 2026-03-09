'use client';

import { FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const socialVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.3 + i * 0.1,
      duration: 0.5
    }
  })
};

export default function Contact() {
  const { t, isRTL } = useLanguage();

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="absolute inset-0 bg-[rgb(var(--muted))]" 
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 0.03, scale: 1 }}
        transition={{ duration: 1.2 }}
        viewport={{ once: true }}
        className="absolute right-0 top-1/3 w-96 h-96 bg-[rgb(var(--accent))] rounded-full blur-3xl" 
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 0.03, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
        viewport={{ once: true }}
        className="absolute left-0 bottom-1/3 w-80 h-80 bg-[rgb(var(--primary))] rounded-full blur-3xl" 
      />

      <div className="relative container-custom">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="heading-1 mb-6"
          >
            {t.contact.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="body-large mb-12"
          >
            {t.contact.subtitle}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="card p-8 sm:p-12 text-center"
          >
            <motion.a 
              whileHover={{ scale: 1.05 }}
              href="mailto:contact@verdian.com"
              className="text-[rgb(var(--primary))] hover:opacity-70 transition-opacity text-lg sm:text-xl inline-block break-all"
            >
              contact@verdian.com
            </motion.a>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-[rgb(var(--muted))]"
            >
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
                className={`body-regular mb-6 sm:mb-8 text-sm sm:text-base ${isRTL ? 'flex-row-reverse' : ''}`}
              >
                {t.contact.offices}
                {t.contact.cities.map((city: string, i: number) => (
                  <span key={i}>
                    <span className="text-[rgb(var(--secondary))] mx-1 sm:mx-2">·</span>
                    {city}
                  </span>
                ))}
              </motion.p>

              <div className={`flex justify-center space-x-6 sm:space-x-8 ${isRTL ? 'space-x-reverse' : ''}`}>
                {[
                  {
                    icon: <FaLinkedin className="w-4 h-4 sm:w-5 sm:h-5" />,
                    href: "https://www.linkedin.com/company/verdian-systems",
                  },
                  {
                    icon: <FaTwitter className="w-4 h-4 sm:w-5 sm:h-5" />,
                    href: "https://twitter.com/verdian_systems",
                  },
                  {
                    icon: <FaFacebook className="w-4 h-4 sm:w-5 sm:h-5" />,
                    href: "https://www.facebook.com/verdiansystems",
                  }
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    custom={index}
                    variants={socialVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.2 }}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[rgb(var(--secondary))] hover:text-[rgb(var(--primary))] transition-colors"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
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
      </div>
    </section>
  );
}
