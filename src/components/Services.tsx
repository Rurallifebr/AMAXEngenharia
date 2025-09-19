import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';

const Services = () => {
  const [activeService, setActiveService] = useState<number | null>(null);
  const whatsappUrl = 'https://wa.me/5534991515822?text=Olá! Gostaria de falar sobre um serviço da AMAX.';

  const services = [
    {
      image: "https://i.ibb.co/CsnXsHK0/1.jpg",
      title: "NR12 — Máquinas e Equipamentos Industriais",
      description: "A AMAX conta com soluções para garantir a segurança dos seus equipamentos e total conformidade com a NR12: Análise Preliminar de Riscos (APR) conforme a norma ABNT NBR ISO 12100: 2013 utilizando a metodologia de estimativa de riscos HRN – Hazard Rating Number; Laudo Técnico de Conformidade à NR12; Projeto de adequação à NR12"
    },
    {
      image: "https://i.ibb.co/1G8CXP0n/2.jpg",
      title: "Máquinas Pesadas",
      description: "A AMAX garante a conformidade de suas máquinas pesadas através de: Laudo Técnico de Integridade Física e Funcionalidade; Projeto de adequação; Plano de Manutenção;"
    },
    {
      image: "https://i.ibb.co/PvCbBY7Z/3.jpg",
      title: "Plano de Rigging",
      description: "A AMAX garante a segurança total no içamento de carga em sua empresa: Elaboração do plano de Rigging, o qual contempla as especificações do equipamento, especificações do local onde a atividade será realizada; Detalhamento operacional (memorial de cálculo); Desenhos técnicos; Informações complementares de segurança; Anotação de Responsabilidade Técnica."
    },
    {
      image: "https://i.ibb.co/5Ws5L33X/4.jpg",
      title: "Linhas de Vida",
      description: "A AMAX oferece serviços especializados para garantir que a sua equipe esteja protegida durante as atividades em altura, além da total conformidade com a NR35: Projeto de linhas de vida; Laudo técnico de inspeção em linhas de vida e sistemas de ancoragem."
    },
    {
      image: "https://i.ibb.co/h1d1c4qw/5.jpg",
      title: "Andaimes",
      description: "A AMAX oferece serviços especializados em: Projetos de montagem de andaimes, assegurando que cada estrutura esteja de acordo com as normas de segurança e as especificações do local; Laudo técnico de inspeção de andaimes já montados, para verificar a conformidade com as regulamentações e garantir a segurança dos trabalhadores."
    },
    {
      image: "https://i.ibb.co/7NRZJ61P/6.jpg",
      title: "Projetos Mecânicos",
      description: "Desenvolvemos soluções completas em engenharia mecânica, desde a concepção até a entrega técnica. Atendemos demandas diversas, como: Projetos estruturais para equipamentos agrícolas, galpões e suportes industriais; Otimização de layout e fluxos produtivos em áreas industriais, visando eficiência e segurança; Rearranjo e adequação de equipamentos dentro de plantas produtivas; Projetos de segurança, como guarda-corpos, proteções e dispositivos de acesso; Desenvolvimento de novas máquinas e equipamentos, desde o zero, com foco em inovação e conformidade normativa."
    },
    {
      image: "https://i.ibb.co/8yCHPcS/crea.jpg",
      title: "Responsabilidade Técnica",
      description: "Empresas que realizam atividades na área de engenharia devem contar com a participação de um profissional registrado no CREA, conhecido como Responsável Técnico (RT). A Responsabilidade Técnica é assumida por um engenheiro habilitado, que planeja, orienta, acompanha e responde pelas atividades técnicas de engenharia realizadas pela empresa.\n\nSe você deseja iniciar uma empresa para atuar no setor de engenharia, ampliar seus serviços ou necessita regularizar o registro da sua empresa no CREA, conte com a equipe de engenheiros da AMAX."
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-heading font-bold text-[#2b4053] mb-6 uppercase">
            NOSSOS SERVIÇOS
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Soluções completas em engenharia mecânica com foco em segurança, 
            conformidade normativa e excelência técnica.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 cursor-pointer border-2 ${
                activeService === index 
                  ? 'border-[#cc9933] shadow-xl transform -translate-y-2' 
                  : 'border-transparent hover:shadow-xl hover:transform hover:-translate-y-1'
              }`}
              onClick={() => setActiveService(activeService === index ? null : index)}
              onMouseEnter={() => setActiveService(index)}
              onMouseLeave={() => setActiveService(null)}
            >
              {/* Image Header */}
              <div className="h-48 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              
              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-[#2b4053] flex-1">
                    {service.title}
                  </h3>
                  <ChevronRight 
                    className={`w-5 h-5 text-[#cc9933] transition-transform flex-shrink-0 ml-2 ${
                      activeService === index ? 'rotate-90' : ''
                    }`} 
                  />
                </div>
                
                <div className={`overflow-hidden transition-all duration-300 ${
                  activeService === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#cc9933] hover:bg-[#b8841f] text-white px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center gap-2 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Falar sobre um serviço
            <ChevronRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;