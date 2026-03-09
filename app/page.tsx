'use client';

import Header from './components/commons/Header';
import Hero from './home/Hero';
import AboutUs from './home/AboutUs';
import Services from './home/Services';
import ATCSection from './home/ATCSection';
import AIDemo from './home/AIDemo';
import ResourceAugmentation from './home/ResourceAugmentation';
import Contact from './home/Contact';
import Footer from './components/commons/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[rgb(var(--background))]">
      {/* Header */}
      <Header />
      
      {/* Main Content */}
      <main className="relative w-full overflow-x-hidden">
        {/* Hero Section with Gradient Background */}
        <div className="hero-gradient py-8 md:py-12 lg:py-16">
          <div className="common-container px-4 sm:px-6 lg:px-8">
            <Hero />
          </div>
        </div>

        {/* About Section */}
        <section className="bg-[rgb(var(--background-light))] py-12 md:py-16 lg:py-20">
          <div className="common-container px-4 sm:px-6 lg:px-8">
            <AboutUs />
          </div>
        </section>

        {/* Services Section */}
        <section className="py-12 md:py-16 lg:py-20">
          <div className="common-container px-4 sm:px-6 lg:px-8">
            <Services />
          </div>
        </section>

        {/* ATC Section with Gradient */}
        <section className="card-gradient py-12 md:py-16 lg:py-20">
          <div className="common-container px-4 sm:px-6 lg:px-8">
            <ATCSection />
          </div>
        </section>

        {/* AI Demo Section */}
        <section className="bg-[rgb(var(--background-light))] py-12 md:py-16 lg:py-20">
          <div className="common-container px-4 sm:px-6 lg:px-8">
            <AIDemo />
          </div>
        </section>

        {/* Resource Augmentation */}
        <section className="py-12 md:py-16 lg:py-20">
          <div className="common-container px-4 sm:px-6 lg:px-8">
            <ResourceAugmentation />
          </div>
        </section>

        {/* Contact Section with Gradient */}
        <section className="card-gradient py-12 md:py-16 lg:py-20">
          <div className="common-container px-4 sm:px-6 lg:px-8">
            <Contact />
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
