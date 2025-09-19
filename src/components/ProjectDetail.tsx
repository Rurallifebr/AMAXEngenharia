import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, FileText, Shield, X, Play, ChevronLeft, ChevronRight } from 'lucide-react';
import Header from './Header';
import Footer from './Footer';
import WhatsAppFloat from './WhatsAppFloat';

const ProjectDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [currentMediaIndex, setCurrentMediaIndex] = useState<number>(0);

  const projects = [
    {
      id: 1,
      slug: 'inspecao-linha-de-vida',
      title: "Inspeção de Linha de Vida",
      image: "https://i.ibb.co/wrdtkvhH/1.jpg",
      summary: "Inspeção de 5 linhas de vida (rígidas/flexíveis) em armazém industrial, conforme NR-35, NR-18, NBR 16325-1/2.",
      details: {
        description: "Foram inspecionadas cinco linhas de vida, tanto rígidas quanto flexíveis, em armazém industrial. A avaliação seguiu um checklist criterioso com base nas principais normas de referência — NR-35, NR-18, NBR 16325-1 e NBR 16325-2 — garantindo conformidade técnica e segurança. Cada sistema recebeu um laudo técnico estruturado, contendo a identificação completa do equipamento, a metodologia de inspeção adotada, o resultado da avaliação normativa, além de conclusões e recomendações técnicas para eventuais readequações. O documento incluiu também checklist detalhado dos componentes e registro fotográfico de todos os pontos avaliados, oferecendo ao cliente uma visão clara e confiável das condições de seus sistemas de proteção contra queda.",
        methodology: "Checklist detalhado, laudo com identificação completa, metodologia técnica aplicada, avaliação normativa criteriosa, conclusões fundamentadas e recomendações práticas",
        deliverables: "Registro fotográfico completo — visão clara e confiável das condições dos sistemas",
        norms: ["NR-35", "NR-18", "NBR 16325-1", "NBR 16325-2"],
        media: [
          { type: 'image', src: "https://i.ibb.co/wrdtkvhH/1.jpg" },
          { type: 'image', src: "https://i.ibb.co/KpCNKXTQ/2.jpg" },
          { type: 'image', src: "https://i.ibb.co/Zzr4BCXp/3.jpg" },
          { type: 'image', src: "https://i.ibb.co/JwWM9706/4.jpg" },
          { type: 'image', src: "https://i.ibb.co/39Y7LXkg/5.jpg" },
          { type: 'image', src: "https://i.ibb.co/dzFsHfv/6.jpg" },
          { type: 'image', src: "https://i.ibb.co/ZRR0Jc6Y/1.jpg" },
          { type: 'image', src: "https://i.ibb.co/whnxnHcw/2.jpg" },
          { type: 'image', src: "https://i.ibb.co/cSLYbqb6/3.jpg" },
          { type: 'image', src: "https://i.ibb.co/Y76FKnDv/4.jpg" },
          { type: 'image', src: "https://i.ibb.co/KzQqX7CN/novo4.jpg" },
          { type: 'image', src: "https://i.ibb.co/MDsj2FyH/novo2.jpg" },
          { type: 'image', src: "https://i.ibb.co/b0yCgPR/novo3.jpg" },
          { type: 'video', src: "https://res.cloudinary.com/dis2easfx/video/upload/v1758280589/IMG_6919_qxledo.mov", poster: "https://i.ibb.co/wrdtkvhH/1.jpg" }
        ]
      }
    },
    {
      id: 2,
      slug: 'projeto-andaimes-tubo-roll',
      title: "Projeto de Andaimes Tipo Tubo Roll",
      image: "https://i.ibb.co/zHCkybM5/1.png",
      summary: "Projeto de duas torres de andaimes tipo Tubo Roll, com alturas de 8,5m e 3,5m, seguindo NR-18, NR-35 e NBR 6494.",
      details: {
        description: "Foram projetadas duas torres de andaimes tipo Tubo Roll, com alturas de 8,5 m e 3,5 m, desenvolvidas de acordo com as restrições de acesso do local de trabalho reportadas pelo cliente: todas as peças deveriam ter comprimento máximo de 2,0 m. O projeto seguiu as principais normas de segurança aplicáveis: NR 18 (Condições e Meio Ambiente de Trabalho na Indústria da Construção), NR 35 (Trabalho em Altura), NBR 6494 (Segurança nos Andaimes), NBR 16489 (Sistemas e Equipamentos de Proteção Individual para Trabalhos em Altura), NBR 16325 (Equipamentos de Proteção Individual contra Quedas). A entrega ao cliente contemplou uma solução completa: projeto executivo, memorial descritivo, memorial de cálculo, procedimento de montagem, desenhos técnicos, lista detalhada dos materiais necessários e emissão da responsabilidade técnica.",
        methodology: "Análise estrutural completa, verificação de cargas, dimensionamento de componentes e validação de segurança",
        deliverables: "Projeto executivo, memorial descritivo, memorial de cálculo, procedimento de montagem, desenhos técnicos, lista de materiais e ART",
        norms: ["NR-18", "NR-35", "NBR 6494", "NBR 16489", "NBR 16325"],
        media: [
          { type: 'image', src: "https://i.ibb.co/zHCkybM5/1.png" },
          { type: 'image', src: "https://i.ibb.co/ksbZ5nmV/2.png" },
          { type: 'image', src: "https://i.ibb.co/Q7TS0dVr/Captura-de-tela-2025-09-18-143411.jpg" },
          { type: 'image', src: "https://i.ibb.co/W4JXfGww/Captura-de-tela-2025-09-18-143049.jpg" },
          { type: 'image', src: "https://i.ibb.co/995Dthrp/Captura-de-tela-2025-09-18-143222.jpg" },
          { type: 'video', src: "https://res.cloudinary.com/dis2easfx/video/upload/v1758280713/Design_sem_nome_1_vf7qsr.mp4", poster: "https://i.ibb.co/zHCkybM5/1.png" }
        ]
      }
    },
    {
      id: 3,
      slug: 'projeto-linha-vida-guarda-corpo-laje',
      title: "Projeto de Linha de Vida e Guarda-Corpo para Laje de Obra",
      image: "https://i.ibb.co/N2m77jFD/Trigonom-trica.png",
      summary: "Projeto completo de proteção contra quedas em obra de prédio administrativo com linhas de vida flexíveis e guarda-corpos.",
      details: {
        description: "Foi desenvolvido o projeto completo de proteção contra quedas em uma obra de prédio administrativo de dois pavimentos, garantindo a segurança dos trabalhadores em altura. O escopo contemplou o dimensionamento e a implantação de linhas de vida flexíveis provisórias em ambas as lajes, totalizando mais de 225 metros de cabo de aço. O trabalho foi realizado em conformidade com as normas NR 35 – Trabalho em Altura, NR 18 – Condições e Meio Ambiente de Trabalho na Indústria da Construção e ABNT NBR 16325 (Partes 1 e 2 – Proteção contra quedas de altura). Também foram projetados guarda-corpos provisórios para a proteção dos vãos de escada. Atendendo à solicitação do cliente, a solução utilizou materiais já disponíveis na obra, como madeira para as travessas e vergalhões de aço para fixação, conciliando economia de recursos com a segurança exigida. Esse projeto seguiu as referências da NBR 14718 – Guarda-corpos para edificações e da NBR 7190 – Projeto de estruturas de madeira, assegurando desempenho adequado e conformidade técnica. A entrega incluiu memorial descritivo, memorial de cálculo, lista completa de materiais, procedimento de montagem e emissão da responsabilidade técnica, oferecendo ao cliente uma solução segura, normativa e economicamente otimizada.",
        methodology: "Projeto estrutural integrado, cálculos de resistência, análise de ancoragens e compatibilização de sistemas",
        deliverables: "Memorial descritivo, memorial de cálculo, lista de materiais, procedimento de montagem e ART",
        norms: ["NR-35", "NR-18", "NBR 16325-1", "NBR 16325-2", "NBR 14718", "NBR 7190"],
        media: [
          { type: 'image', src: "https://i.ibb.co/7Nx5c3CP/Frontal.png" },
          { type: 'image', src: "https://i.ibb.co/Cs1JVf1J/Lateral.png" },
          { type: 'image', src: "https://i.ibb.co/N2m77jFD/Trigonom-trica.png" },
          { type: 'image', src: "https://i.ibb.co/gFgdyTr3/Captura-de-tela-2025-09-18-145523.jpg" },
          { type: 'video', src: "https://res.cloudinary.com/dis2easfx/video/upload/v1757783263/V%C3%ADdeo_Montagem_Linhas_de_vida_1_cnviq2.mp4", poster: "https://i.ibb.co/Fk3qgt5V/capa.jpg" }
        ]
      }
    },
    {
      id: 4,
      slug: 'projeto-rearranjo-layout-armazem',
      title: "Projeto de Rearranjo do Layout dos Equipamentos envolvidos na Moagem de Farelo de Soja",
      image: "https://i.ibb.co/5WZVtNPr/Whats-App-Image-2025-09-10-at-17-35-55.jpg",
      summary: "Rearranjo de equipamentos em galpão industrial para classificação de farelo de soja com modelamento 3D e análise de fluxo.",
      details: {
        description: "Foi desenvolvido o projeto de rearranjo dos equipamentos de um galpão industrial destinado à classificação do farelo de soja. O trabalho contemplou o modelamento tridimensional de todos os equipamentos envolvidos no processo — peneiras, esteiras transportadoras por corrente, balança de fluxo, moinhos, tubulações e acessórios — assegurando precisão no estudo de interferências e otimização de espaços. Além disso, foi realizado também projeto estrutural para os novos equipamentos e análise do fluxo do produto nas novas tubulações. A demanda surgiu da necessidade do cliente de instalar dois novos equipamentos no processo produtivo. Para viabilizar essa adequação, foi realizado um estudo comparativo entre o layout atual e a proposta futura, de modo a garantir melhor fluxo operacional e segurança na operação. Esse trabalho exigiu diversas visitas técnicas ao local, voltadas à coleta de dimensões e à avaliação das condições existentes, possibilitando a elaboração de uma solução eficaz e personalizada. A AMAX também acompanhou e supervisionou toda a obra para garantir conformidade com o projeto.",
        methodology: "Modelamento 3D, estudo de interferências, análise de fluxo, projeto estrutural e supervisão de obra",
        deliverables: "Projeto executivo, modelamento 3D, análise comparativa de layouts e supervisão técnica",
        norms: ["NR-12", "NBR 8800"],
        media: [
          { type: 'image', src: "https://i.ibb.co/5WZVtNPr/Whats-App-Image-2025-09-10-at-17-35-55.jpg" },
          { type: 'image', src: "https://i.ibb.co/RGk5YZkS/Torre-de-farelo-1.jpg" },
          { type: 'image', src: "https://i.ibb.co/Q7ZDjJgs/Torre-de-farelo-2.jpg" },
          { type: 'video', src: "https://res.cloudinary.com/dis2easfx/video/upload/v1758281325/V%C3%ADdeo_Rearranjo_convertido_ivn7se.mp4", poster: "https://i.ibb.co/5WZVtNPr/Whats-App-Image-2025-09-10-at-17-35-55.jpg" }
        ]
      }
    },
    {
      id: 5,
      slug: 'projeto-linha-vida-vertical-flexivel',
      title: "Projeto de Linha de Vida Vertical Flexível",
      image: "https://i.ibb.co/Z1HRZW2n/1.jpg",
      summary: "Projeto técnico de linha de vida vertical em três lances de escada marinheiro para acesso a caixa d'água.",
      details: {
        description: "Foi desenvolvido o projeto técnico de uma linha de vida vertical instalada em três lances de escada tipo marinheiro, destinados ao acesso a uma caixa d'água. O sistema foi dimensionado em três trechos de 10,2 metros cada, totalizando 30,6 metros de proteção vertical. A entrega contemplou memorial descritivo, memorial de cálculo, lista completa de materiais, procedimento de montagem e emissão da responsabilidade técnica, assegurando conformidade com as normas de segurança. Além disso, foi realizada a inspeção da linha de vida após a instalação, garantindo que o sistema estivesse plenamente apto para uso seguro.",
        methodology: "Dimensionamento vertical, cálculos estruturais, especificação de materiais e inspeção pós-instalação",
        deliverables: "Memorial descritivo, memorial de cálculo, lista de materiais, procedimento de montagem, ART e inspeção",
        norms: ["NR-35", "NBR 16325-1", "NBR 16325-2"],
        media: [
          { type: 'image', src: "https://i.ibb.co/Z1HRZW2n/1.jpg" },
          { type: 'image', src: "https://i.ibb.co/39g56XKP/2.jpg" },
          { type: 'image', src: "https://i.ibb.co/Xfh3TDVc/3.jpg" },
          { type: 'image', src: "https://i.ibb.co/j9xjhZgG/4.jpg" },
          { type: 'image', src: "https://i.ibb.co/tTk2zzXq/5.jpg" },
          { type: 'image', src: "https://i.ibb.co/p6CwnQHR/6.jpg" }
        ]
      }
    }
  ];

  const project = projects.find(p => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="pt-32 pb-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-heading font-bold text-[#2b4053] mb-6">
              Projeto não encontrado
            </h1>
            <button
              onClick={() => {
                sessionStorage.setItem('fromProjectDetail', 'true');
                navigate('/');
              }}
              className="bg-[#cc9933] hover:bg-[#b8841f] text-white px-8 py-4 rounded-lg font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <ArrowLeft size={20} />
              Voltar ao início
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-gradient-to-r from-[#2b4053] to-[#cc9933]">
        <div className="container mx-auto px-4">
          <button
            onClick={() => {
              sessionStorage.setItem('fromProjectDetail', 'true');
              navigate('/');
            }}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-6 py-3 rounded-lg font-semibold inline-flex items-center gap-2 transition-colors mb-8"
          >
            <ArrowLeft size={20} />
            Voltar ao portfólio
          </button>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-heading font-bold text-white mb-6 uppercase">
                {project.title}
              </h1>
              <p className="text-xl text-white/90 leading-relaxed">
                {project.summary}
              </p>
            </div>
            
            <div className="relative">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Description */}
            <div className="mb-16">
              <div className="flex items-center gap-3 mb-6">
                <FileText className="w-6 h-6 text-[#cc9933]" />
                <h2 className="text-3xl font-heading font-bold text-[#2b4053] uppercase">
                  Descrição do Projeto
                </h2>
              </div>
              <div className="bg-gray-50 rounded-2xl p-8">
                <p className="text-gray-700 leading-relaxed text-lg">
                  {project.details.description}
                </p>
              </div>
            </div>

            {/* Technical Details */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="bg-white border border-gray-200 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-[#2b4053] mb-4 uppercase">
                  Metodologia
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {project.details.methodology}
                </p>
              </div>
              
              <div className="bg-white border border-gray-200 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-[#2b4053] mb-4 uppercase">
                  Entregáveis
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {project.details.deliverables}
                </p>
              </div>
            </div>

            {/* Norms */}
            <div className="mb-16">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="w-6 h-6 text-[#cc9933]" />
                <h2 className="text-3xl font-heading font-bold text-[#2b4053] uppercase">
                  Normas Aplicadas
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {project.details.norms.map((norm, index) => (
                  <span 
                    key={index}
                    className="bg-[#cc9933] text-white px-6 py-3 rounded-full font-semibold text-lg"
                  >
                    {norm}
                  </span>
                ))}
              </div>
            </div>

            {/* Media Gallery */}
            {project.details.media && (
              <div className="mb-16">
                <h2 className="text-3xl font-heading font-bold text-[#2b4053] mb-8 uppercase">
                  Galeria do Projeto
                </h2>
                
                {/* Media Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {project.details.media.map((media, index) => (
                    <div 
                      key={index}
                      className="relative group cursor-pointer"
                      onClick={() => {
                        if (media.type === 'image') {
                          setSelectedImage(media.src);
                          setCurrentMediaIndex(index);
                        } else {
                          setSelectedVideo(media.src);
                          setCurrentMediaIndex(index);
                        }
                      }}
                    >
                      {media.type === 'image' ? (
                        <img 
                          src={media.src} 
                          alt={`${project.title} - Imagem ${index + 1}`}
                          className="w-full h-64 object-cover rounded-lg shadow-lg group-hover:shadow-xl transition-shadow"
                        />
                      ) : (
                        <div className="relative">
                          <video 
                            className="w-full h-64 object-cover rounded-lg shadow-lg group-hover:shadow-xl transition-shadow"
                            poster={media.poster}
                            muted
                          >
                            <source src={media.src} type="video/mp4" />
                            <source src={media.src} type="video/mov" />
                          </video>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="bg-black bg-opacity-50 rounded-full p-4">
                              <Play className="w-8 h-8 text-white" />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="text-center bg-gradient-to-r from-[#2b4053] to-[#cc9933] rounded-2xl p-12 text-white">
              <h3 className="text-2xl font-bold mb-4 uppercase">
                Interessado em um projeto similar?
              </h3>
              <p className="text-white/90 mb-8 max-w-2xl mx-auto">
                Entre em contato conosco para discutir como podemos ajudar sua empresa 
                com soluções personalizadas em engenharia mecânica.
              </p>
              <a
                href={`https://wa.me/5534991515822?text=Olá! Vi o projeto "${project.title}" no portfólio da AMAX e gostaria de conversar.`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#2b4053] hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center gap-2 transition-colors"
              >
                Falar com um engenheiro
                <ArrowLeft className="rotate-180" size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation functions */}
      {(() => {
        const currentProject = project;
        const totalMedia = currentProject?.details.media?.length || 0;
        
        const goToNextMedia = () => {
          const nextIndex = (currentMediaIndex + 1) % totalMedia;
          setCurrentMediaIndex(nextIndex);
          const nextMedia = currentProject?.details.media?.[nextIndex];
          if (nextMedia) {
            if (nextMedia.type === 'image') {
              setSelectedImage(nextMedia.src);
              setSelectedVideo(null);
            } else {
              setSelectedVideo(nextMedia.src);
              setSelectedImage(null);
            }
          }
        };

        const goToPrevMedia = () => {
          const prevIndex = (currentMediaIndex - 1 + totalMedia) % totalMedia;
          setCurrentMediaIndex(prevIndex);
          const prevMedia = currentProject?.details.media?.[prevIndex];
          if (prevMedia) {
            if (prevMedia.type === 'image') {
              setSelectedImage(prevMedia.src);
              setSelectedVideo(null);
            } else {
              setSelectedVideo(prevMedia.src);
              setSelectedImage(null);
            }
          }
        };

        const closeModal = () => {
          setSelectedImage(null);
          setSelectedVideo(null);
        };

      {/* Image Modal */}
        return (selectedImage || selectedVideo) && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-7xl max-h-full">
            {/* Close button */}
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors z-10"
            >
              <X size={32} />
            </button>
            
            {/* Navigation arrows */}
            {totalMedia > 1 && (
              <>
                <button
                  onClick={goToPrevMedia}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Mídia anterior"
                >
                  <ChevronLeft size={24} />
                </button>
                
                <button
                  onClick={goToNextMedia}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Próxima mídia"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}
            
            {/* Counter */}
            {totalMedia > 1 && (
              <div className="absolute -top-12 left-0 text-white text-sm">
                {currentMediaIndex + 1} de {totalMedia}
              </div>
            )}
            
            {/* Media content */}
            {selectedImage ? (
              <img 
                src={selectedImage} 
                alt="Imagem ampliada"
                className="max-w-[90vw] max-h-[80vh] object-contain rounded-lg"
              />
            ) : selectedVideo ? (
              <video 
                controls 
                autoPlay
                className="max-w-[90vw] max-h-[80vh] rounded-lg"
              >
                <source src={selectedVideo} type="video/mp4" />
                <source src={selectedVideo} type="video/mov" />
                Seu navegador não suporta o elemento de vídeo.
              </video>
            ) : null}
          </div>
        </div>
        );
      })()}
      
      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default ProjectDetail;