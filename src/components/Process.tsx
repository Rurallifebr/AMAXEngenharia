import React from 'react';

const Process = () => {
  const whatsappUrl = 'https://wa.me/5534991515822?text=Olá! Quero solicitar uma visita técnica da AMAX.';

  const steps = [
    {
      number: 1,
      title: "Alinhamento da demanda",
      description: "Realizamos uma reunião para compreender as necessidades do cliente. Se necessário, realizamos uma visita até o local para melhor entendimento da demanda."
    },
    {
      number: 2,
      title: "Proposta comercial",
      description: "Enviamos a proposta comercial com o escopo completo do serviço, prazo de entrega, precificação e formas de pagamento."
    },
    {
      number: 3,
      title: "Contrato",
      description: "Após o aceite da proposta comercial, enviamos um contrato de serviço para assinatura do cliente, assegurando juridicamente as duas partes envolvidas."
    },
    {
      number: 4,
      title: "Visita técnica",
      description: "Realizamos uma visita técnica ao local, documentando os pontos inspecionados com fotos e vídeos e avaliando-os conforme normas aplicáveis."
    },
    {
      number: 5,
      title: "Laudo técnico",
      description: "Elaboramos o relatório que detalha as conformidades e não conformidades identificadas e aponta as recomendações para adequações necessárias."
    },
    {
      number: 6,
      title: "Apresentação do laudo",
      description: "Realizamos uma reunião para apresentar o laudo técnico e planejar as etapas seguintes para adequação do equipamento às normas."
    },
    {
      number: 7,
      title: "Projeto de adequação",
      description: "Caso sejam identificadas não conformidades, desenvolvemos o projeto de adequação e acompanhamos sua execução até que o equipamento esteja em total conformidade com as normas vigentes."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header with gold background */}
        <div className="relative mb-16">
          <div className="bg-[#cc9933] text-white py-6 px-8 rounded-r-full max-w-md">
            <h2 className="text-3xl font-heading font-bold uppercase">
              COMO TRABALHAMOS
            </h2>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Horizontal line connecting all circles */}
          <div className="absolute top-8 left-0 right-0 h-0.5 bg-[#2b4053] hidden lg:block"></div>
          
          <div className="grid grid-cols-1 lg:grid-cols-7 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                {/* Circle with number */}
                <div className="bg-[#2b4053] text-white w-16 h-16 rounded-full flex items-center justify-center mb-4 shadow-lg relative z-10 font-bold text-xl">
                  {step.number}
                </div>
                
                {/* Vertical line for mobile */}
                <div className="w-0.5 h-4 bg-[#2b4053] mb-4 lg:hidden"></div>
                
                {/* Content */}
                <div className="max-w-xs">
                  <h3 className="font-bold text-[#2b4053] mb-3 text-sm uppercase tracking-wide">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#cc9933] hover:bg-[#b8841f] text-white px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center gap-2 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Quero uma visita técnica
          </a>
        </div>
      </div>
    </section>
  );
};

export default Process;