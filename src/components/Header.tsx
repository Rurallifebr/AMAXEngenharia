import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const whatsappUrl = 'https://wa.me/5534991515822?text=Olá! Gostaria de falar com um engenheiro da AMAX.';

  return (
    <header className="fixed top-0 w-full z-50 bg-white shadow-md border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center">
            <img 
              src="https://i.ibb.co/MmzqktS/Logo-png.png" 
              alt="AMAX Soluções em Engenharia"
              className="h-10 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="font-medium transition-colors text-[#2b4053] hover:text-[#cc9933]"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="font-medium transition-colors text-[#2b4053] hover:text-[#cc9933]"
            >
              Serviços
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')}
              className="font-medium transition-colors text-[#2b4053] hover:text-[#cc9933]"
            >
              Portfólio
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="font-medium transition-colors text-[#2b4053] hover:text-[#cc9933]"
            >
              Sobre nós
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="font-medium transition-colors text-[#2b4053] hover:text-[#cc9933]"
            >
              Contato
            </button>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#cc9933] hover:bg-[#b8841f] text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Fale no WhatsApp
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#2b4053]"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <nav className="py-4 space-y-4">
              <button 
                onClick={() => scrollToSection('home')}
                className="block w-full text-left px-4 py-2 text-[#2b4053] hover:text-[#cc9933] font-medium"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('services')}
                className="block w-full text-left px-4 py-2 text-[#2b4053] hover:text-[#cc9933] font-medium"
              >
                Serviços
              </button>
              <button 
                onClick={() => scrollToSection('portfolio')}
                className="block w-full text-left px-4 py-2 text-[#2b4053] hover:text-[#cc9933] font-medium"
              >
                Portfólio
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="block w-full text-left px-4 py-2 text-[#2b4053] hover:text-[#cc9933] font-medium"
              >
                Sobre nós
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left px-4 py-2 text-[#2b4053] hover:text-[#cc9933] font-medium"
              >
                Contato
              </button>
              <div className="px-4 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-[#cc9933] hover:bg-[#b8841f] text-white text-center px-6 py-2 rounded-lg font-medium transition-colors"
                >
                  Fale no WhatsApp
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;