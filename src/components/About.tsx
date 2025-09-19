import React from 'react';
import { Target, Eye, Heart } from 'lucide-react';

const About = () => {
  const whatsappUrl = 'https://wa.me/5534991515822?text=Olá! Gostaria de falar diretamente com o engenheiro Marcus Almeida da AMAX.';

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-heading font-bold text-[#2b4053] mb-6 uppercase">
            SOBRE A AMAX
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conheça nossa história, valores e compromisso com a excelência em engenharia.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <img 
              src="https://i.ibb.co/chWT8rCT/imagem-quem-somos.png" 
              alt="Equipe AMAX Soluções em Engenharia"
              className="w-full rounded-2xl shadow-lg"
            />
          </div>
          
          <div>
            <h3 className="text-3xl font-bold text-[#2b4053] mb-6 uppercase">
              QUEM SOMOS
            </h3>
            <div className="text-gray-600 leading-relaxed space-y-4">
              <p>
                Fundada por dois engenheiros mecânicos, a AMAX Soluções em Engenharia nasceu com o 
                propósito de simplificar o atendimento às normas regulamentadoras, oferecendo serviços 
                de alta qualidade e confiabilidade.
              </p>
              <p>
                Nossa experiência e expertise técnica, combinadas com uma sólida rede de parceiros 
                em todo o Brasil, nos permite atender projetos de qualquer porte e complexidade, 
                sempre mantendo os mais altos padrões de qualidade e segurança.
              </p>
              <p>
                Trabalhamos com foco na excelência técnica, conformidade normativa e na construção 
                de relacionamentos duradouros com nossos clientes, oferecendo soluções personalizadas 
                que atendem às necessidades específicas de cada projeto.
              </p>
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-gray-50 rounded-2xl p-8 text-center">
            <div className="bg-[#cc9933] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Target className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-[#2b4053] mb-4">Missão</h3>
            <p className="text-gray-600 leading-relaxed">
              Garantir a gestão eficaz e integrada da segurança na operação de máquinas e equipamentos, 
              oferecendo soluções técnicas de alta qualidade que assegurem conformidade normativa e 
              proteção aos trabalhadores.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 text-center">
            <div className="bg-[#cc9933] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Eye className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-[#2b4053] mb-4">Visão</h3>
            <p className="text-gray-600 leading-relaxed">
              Ser reconhecida como a principal referência no Brasil em soluções inovadoras e eficazes 
              para segurança em máquinas e equipamentos, contribuindo para um ambiente de trabalho 
              mais seguro e produtivo.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 text-center">
            <div className="bg-[#cc9933] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-[#2b4053] mb-4">Princípios</h3>
            <p className="text-gray-600 leading-relaxed">
              Transparência, qualidade e confiabilidade são os pilares que fundamentam todas as nossas 
              ações e decisões, garantindo que cada projeto seja executado com máxima excelência técnica.
            </p>
          </div>
        </div>

        <div className="text-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#cc9933] hover:bg-[#b8841f] text-white px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center gap-2 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Fale diretamente com nosso engenheiro Marcus Almeida
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;