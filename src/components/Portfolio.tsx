import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Portfolio = () => {
  const navigate = useNavigate();
  const [currentProject, setCurrentProject] = useState(0);

  const projects = [
    {
      id: 1,
      slug: 'inspecao-linha-de-vida',
      title: "Inspeção de Linha de Vida",
      image: "https://i.ibb.co/wrdtkvhH/1.jpg",
      description: "Foram inspecionadas cinco linhas de vida, tanto rígidas quanto flexíveis, em armazém industrial. A avaliação seguiu um checklist criterioso com base nas principais normas de referência — NR-35, NR-18, NBR 16325-1 e NBR 16325-2 — garantindo conformidade técnica e segurança. Cada sistema recebeu um laudo técnico estruturado, contendo a identificação completa do equipamento, a metodologia de inspeção adotada, o resultado da avaliação normativa, além de conclusões e recomendações técnicas para eventuais readequações."
    },
    {
      id: 2,
      slug: 'projeto-andaimes-tubo-roll',
      title: "Projeto de Andaimes Tipo Tubo Roll",
      image: "https://i.ibb.co/zHCkybM5/1.png",
      description: "Foram projetadas duas torres de andaimes tipo Tubo Roll, com alturas de 8,5 m e 3,5 m, desenvolvidas de acordo com as restrições de acesso do local de trabalho reportadas pelo cliente: todas as peças deveriam ter comprimento máximo de 2,0 m. O projeto seguiu as principais normas de segurança aplicáveis: NR 18, NR 35, NBR 6494, NBR 16489, NBR 16325. A entrega ao cliente contemplou uma solução completa: projeto executivo, memorial descritivo, memorial de cálculo, procedimento de montagem, desenhos técnicos, lista detalhada dos materiais necessários e emissão da responsabilidade técnica."
    },
    {
      id: 3,
      slug: 'projeto-linha-vida-guarda-corpo-laje',
      title: "Projeto de Linha de Vida e Guarda-Corpo para Laje de Obra",
      video: "https://res.cloudinary.com/dis2easfx/video/upload/v1757783263/V%C3%ADdeo_Montagem_Linhas_de_vida_1_cnviq2.mp4",
      thumbnail: "https://i.ibb.co/Fk3qgt5V/capa.jpg",
      description: "Foi desenvolvido o projeto completo de proteção contra quedas em uma obra de prédio administrativo de dois pavimentos, garantindo a segurança dos trabalhadores em altura. O escopo contemplou o dimensionamento e a implantação de linhas de vida flexíveis provisórias em ambas as lajes, totalizando mais de 225 metros de cabo de aço. O trabalho foi realizado em conformidade com as normas NR 35, NR 18 e ABNT NBR 16325. Também foram projetados guarda-corpos provisórios para a proteção dos vãos de escada."
    },
    {
      id: 4,
      slug: 'projeto-rearranjo-layout-armazem',
      title: "Projeto de Rearranjo do Layout dos Equipamentos envolvidos na Moagem de Farelo de Soja",
      image: "https://i.ibb.co/5WZVtNPr/Whats-App-Image-2025-09-10-at-17-35-55.jpg",
      description: "Foi desenvolvido o projeto de rearranjo dos equipamentos de um galpão industrial destinado à classificação do farelo de soja. O trabalho contemplou o modelamento tridimensional de todos os equipamentos envolvidos no processo — peneiras, esteiras transportadoras por corrente, balança de fluxo, moinhos, tubulações e acessórios — assegurando precisão no estudo de interferências e otimização de espaços. Além disso, foi realizado também projeto estrutural para os novos equipamentos e análise do fluxo do produto nas novas tubulações."
    },
    {
      id: 5,
      slug: 'projeto-linha-vida-vertical-flexivel',
      title: "Projeto de Linha de Vida Vertical Flexível",
      image: "https://i.ibb.co/7tykC1nK/linha-de-vida.jpg",
      description: "Foi desenvolvido o projeto técnico de uma linha de vida vertical instalada em três lances de escada tipo marinheiro, destinados ao acesso a uma caixa d'água. O sistema foi dimensionado em três trechos de 10,2 metros cada, totalizando 30,6 metros de proteção vertical. A entrega contemplou memorial descritivo, memorial de cálculo, lista completa de materiais, procedimento de montagem e emissão da responsabilidade técnica, assegurando conformidade com as normas de segurança."
    }
  ];

  const clientLogos = [
    "https://i.ibb.co/DHjqXjw6/1.jpg",
    "https://i.ibb.co/k2nN2pjj/2.jpg", 
    "https://i.ibb.co/Y7tshkNG/3.jpg",
    "https://i.ibb.co/Fq5SfzHy/4.jpg",
    "https://i.ibb.co/hJjP9XGN/5.jpg",
    "https://i.ibb.co/ynx7r0LV/6.jpg",
    "https://i.ibb.co/xqsYsPDn/7.jpg",
    "https://i.ibb.co/3YjBF9B0/8.jpg",
    "https://i.ibb.co/gbmRfFrv/9.jpg"
  ];

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const goToProject = (index: number) => {
    setCurrentProject(index);
  };

  const handleProjectClick = (slug: string) => {
    navigate(`/portfolio/${slug}`);
  };

  const currentProjectData = projects[currentProject];

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-16">
          <h2 className="text-4xl font-heading font-bold text-[#2b4053] mb-2 uppercase">
            Serviços realizados
          </h2>
          <div className="w-24 h-1 bg-[#cc9933] mb-8"></div>
        </div>

        {/* Portfolio Slider */}
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
            {/* Left Side - Content */}
            <div className="space-y-6">
              <h3 className="text-2xl lg:text-3xl font-bold text-[#2b4053] leading-tight">
                {currentProjectData.title}
              </h3>
              
              <div className="text-gray-600 leading-relaxed space-y-4">
                <p>{currentProjectData.description}</p>
              </div>

              <button
                onClick={() => handleProjectClick(currentProjectData.slug)}
                className="bg-[#cc9933] hover:bg-[#b8841f] text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-block"
              >
                Ver detalhes completos
              </button>
            </div>

            {/* Right Side - Image with Navigation */}
            <div className="relative">
              {/* Navigation Arrows */}
              <button
                onClick={prevProject}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-100 text-[#2b4053] w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-colors z-10"
                aria-label="Projeto anterior"
              >
                <ChevronLeft size={24} />
              </button>

              <button
                onClick={nextProject}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white hover:bg-gray-100 text-[#2b4053] w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-colors z-10"
                aria-label="Próximo projeto"
              >
                <ChevronRight size={24} />
              </button>

              {/* Image Container */}
              <div className="relative bg-white rounded-2xl p-4 shadow-lg">
                <div className="rounded-xl overflow-hidden">
                  {currentProjectData.video ? (
                    <div className="relative">
                      <video 
                        controls 
                        className="w-full h-96 object-cover rounded-xl"
                        poster={currentProjectData.thumbnail}
                      >
                        <source src={currentProjectData.video} type="video/mp4" />
                        Seu navegador não suporta o elemento de vídeo.
                      </video>
                    </div>
                  ) : (
                    <img 
                      src={currentProjectData.image} 
                      alt={currentProjectData.title}
                      className="w-full h-96 object-cover rounded-xl"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center space-x-3">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => goToProject(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentProject 
                    ? 'bg-[#2b4053]' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Ir para projeto ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Clients Section */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mt-16">
          <h3 className="text-2xl font-bold text-[#2b4053] text-center mb-8">
            Alguns clientes que confiam na AMAX
          </h3>
          
          <div className="relative overflow-hidden">
            <div className="flex animate-marquee space-x-16 items-center">
              {[...clientLogos, ...clientLogos].map((logo, index) => (
                <img 
                  key={index}
                  src={logo}
                  alt={`Cliente ${(index % clientLogos.length) + 1}`}
                  className="flex-shrink-0 h-20 w-auto object-contain bg-white px-6 py-3 rounded-lg shadow-sm"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;