import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const whatsappUrl = 'https://wa.me/5534991515822?text=Olá! Gostaria de falar com um engenheiro da AMAX.';
  
  const scrollToPortfolio = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home"
      className="min-h-screen bg-[#2b4053] relative flex items-center overflow-hidden pt-32"
      style={{
        backgroundImage: `
          url("https://i.ibb.co/ynYMMjJH/background-corrigido.jpg"),
          url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M30 30l30-30v60l-30-30zM0 30l30 30V0L0 30z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")
        `,
        backgroundSize: 'cover, 60px 60px',
        backgroundPosition: 'center, center',
        backgroundRepeat: 'no-repeat, repeat',
        backgroundBlendMode: 'overlay'
      }}
    >
      {/* Geometric Pattern Overlay */}
      <div className="absolute inset-0 bg-[#2b4053] bg-opacity-20">
        <div className="absolute top-20 left-10 w-32 h-32 border border-white/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 border border-[#cc9933]/20 rounded-lg rotate-45"></div>
        <div className="absolute top-1/2 right-1/4 w-16 h-16 border-2 border-white/5 rounded-full"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-8 leading-tight uppercase">
            EXCELÊNCIA EM SOLUÇÕES DE <span className="text-[#cc9933]">ENGENHARIA MECÂNICA</span> PARA VOCÊ E SUA EMPRESA.
          </h1>
          
          <p className="text-xl md:text-2xl mb-16 text-white/90 max-w-3xl mx-auto leading-relaxed">
            Projetos, laudos, inspeções e responsabilidade técnica com conformidade normativa e foco em segurança.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#cc9933] hover:bg-[#b8841f] text-white px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center gap-2 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Fale com um engenheiro agora
              <ArrowRight size={20} />
            </a>
            
            <button
              onClick={scrollToPortfolio}
              className="border-2 border-white hover:bg-white hover:text-[#2b4053] text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
            >
              Ver Portfólio
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;