import { Scissors, Clock, Award, Phone, MapPin, Mail } from 'lucide-react';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-neutral-900/95 backdrop-blur-sm border-b border-neutral-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Scissors className="w-8 h-8 text-amber-500" />
              <span className="text-2xl font-bold text-white">Ediz Barber</span>
            </div>
            <div className="hidden md:flex gap-8">
              <a href="#accueil" className="text-neutral-300 hover:text-amber-500 transition-colors">Accueil</a>
              <a href="#services" className="text-neutral-300 hover:text-amber-500 transition-colors">Services</a>
              <a href="#galerie" className="text-neutral-300 hover:text-amber-500 transition-colors">Galerie</a>
              <a href="#apropos" className="text-neutral-300 hover:text-amber-500 transition-colors">À Propos</a>
              <a href="#contact" className="text-neutral-300 hover:text-amber-500 transition-colors">Contact</a>
            </div>
            <button className="bg-amber-500 text-neutral-900 px-6 py-2 rounded-md font-semibold hover:bg-amber-600 transition-colors">
              Réserver
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Hero />
        <Services />
        <Gallery />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}