import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const PrivacyPolicy = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <button
            onClick={() => navigate('/')}
            className="bg-[#cc9933] hover:bg-[#b8841f] text-white px-6 py-3 rounded-lg font-semibold inline-flex items-center gap-2 transition-colors mb-8"
          >
            <ArrowLeft size={20} />
            Voltar ao início
          </button>
          
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-heading font-bold text-[#2b4053] mb-8 uppercase">
              Política de Privacidade
            </h1>
            
            <div className="prose prose-lg max-w-none">
              <div className="bg-gray-50 rounded-2xl p-8 mb-8">
                <p className="text-gray-600 mb-4">
                  <strong>Última atualização:</strong> {new Date().toLocaleDateString('pt-BR')}
                </p>
                <p className="text-gray-700 leading-relaxed">
                  A AMAX Soluções em Engenharia Ltda está comprometida em proteger e respeitar sua privacidade. 
                  Esta Política de Privacidade explica como coletamos, usamos e protegemos suas informações pessoais.
                </p>
              </div>

              <div className="space-y-8">
                <section>
                  <h2 className="text-2xl font-bold text-[#2b4053] mb-4">1. Informações que Coletamos</h2>
                  <div className="text-gray-700 space-y-4">
                    <p>Coletamos informações que você nos fornece diretamente, incluindo:</p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>Nome completo</li>
                      <li>Endereço de e-mail</li>
                      <li>Número de telefone</li>
                      <li>Informações sobre sua empresa</li>
                      <li>Mensagens e comunicações conosco</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-[#2b4053] mb-4">2. Como Usamos suas Informações</h2>
                  <div className="text-gray-700 space-y-4">
                    <p>Utilizamos suas informações para:</p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>Responder às suas consultas e solicitações</li>
                      <li>Fornecer nossos serviços de engenharia</li>
                      <li>Enviar informações sobre nossos serviços</li>
                      <li>Melhorar nosso site e serviços</li>
                      <li>Cumprir obrigações legais</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-[#2b4053] mb-4">3. Compartilhamento de Informações</h2>
                  <div className="text-gray-700 space-y-4">
                    <p>
                      Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros, 
                      exceto nas seguintes situações:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>Com seu consentimento explícito</li>
                      <li>Para cumprir obrigações legais</li>
                      <li>Para proteger nossos direitos e propriedade</li>
                      <li>Com prestadores de serviços que nos auxiliam (sob acordos de confidencialidade)</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-[#2b4053] mb-4">4. Segurança dos Dados</h2>
                  <div className="text-gray-700 space-y-4">
                    <p>
                      Implementamos medidas de segurança técnicas e organizacionais apropriadas para proteger 
                      suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-[#2b4053] mb-4">5. Seus Direitos</h2>
                  <div className="text-gray-700 space-y-4">
                    <p>Você tem o direito de:</p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>Acessar suas informações pessoais</li>
                      <li>Corrigir informações incorretas</li>
                      <li>Solicitar a exclusão de suas informações</li>
                      <li>Retirar seu consentimento a qualquer momento</li>
                      <li>Solicitar a portabilidade de seus dados</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-[#2b4053] mb-4">6. Cookies</h2>
                  <div className="text-gray-700 space-y-4">
                    <p>
                      Nosso site pode usar cookies para melhorar sua experiência de navegação. 
                      Você pode configurar seu navegador para recusar cookies, mas isso pode afetar 
                      a funcionalidade do site.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-[#2b4053] mb-4">7. Alterações nesta Política</h2>
                  <div className="text-gray-700 space-y-4">
                    <p>
                      Podemos atualizar esta Política de Privacidade periodicamente. 
                      Notificaremos sobre mudanças significativas através do nosso site ou por e-mail.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-[#2b4053] mb-4">8. Contato</h2>
                  <div className="text-gray-700 space-y-4">
                    <p>
                      Se você tiver dúvidas sobre esta Política de Privacidade, entre em contato conosco:
                    </p>
                    <div className="bg-gray-50 rounded-lg p-6">
                      <p><strong>AMAX Soluções em Engenharia Ltda</strong></p>
                      <p>E-mail: contato@amaxengenharia.com.br</p>
                      <p>Telefone: (34) 99151-5822</p>
                      <p>Endereço: Rua Irma Dulce 67, Santa Mônica — Uberlândia-MG</p>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;