import PremiumHero from '@/components/Hero';
import PremiumNavbar from '@/components/Navbar';
import Soical from '@/components/Soical';
import ProblemSection from '@/components/ProblemSection';
import React from 'react'
import Services from '@/components/Services';
import TestimonialsSection from '@/components/Clients';
import ContactSection from '@/components/Contact';
import Footer from '@/components/Footer';
import About from '@/components/About';

const App = () => {
  return (
    <div>
      <PremiumNavbar />
      <PremiumHero />
      <Services />
     <TestimonialsSection />
     <ContactSection />
     <Footer />
    </div>
  )
}

export default App;