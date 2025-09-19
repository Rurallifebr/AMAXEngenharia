import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const TermsOfUse = () => {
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
              Termos de Uso
            </h1>
            
            <div className="prose prose-lg max-w-none">
              <div className="bg-gray-50 rounded-2xl p-8 mb-8">
                <p className="text-gray-600 mb-4">
                  <strong>Última atualização:</strong> {new Date().toLocaleDateString('pt-BR')}
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Bem-vindo ao site da AMAX Soluções em Engenharia Ltda. Ao acessar e usar este site, 
                  você concorda em cumprir e estar vinculado aos seguintes termos e condições de uso.
                </p>
              </div>

              <div className="space-y-8">
                <section>
                  <h2 className="text-2xl font-bold text-[#2b4053] mb-4">1. Aceitação dos Termos</h2>
                  <div className="text-gray-700 space-y-4">
                    <p>
                      Ao acessar e usar este site, você aceita e concorda em estar vinculado aos termos 
                      e condições deste acordo. Se você não concordar com qualquer parte destes termos, 
                      não deve usar nosso site.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-[#2b4053] mb-4">2. Uso do Site</h2>
                  <div className="text-gray-700 space-y-4">
                    <p>Você pode usar nosso site para:</p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>Visualizar informações sobre nossos serviços</li>
                      <li>Entrar em contato conosco</li>
                      <li>Solicitar orçamentos e consultas</li>
                      <li>Acessar nosso portfólio de projetos</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-[#2b4053] mb-4">3. Restrições de Uso</h2>
                  <div className="text-gray-700 space-y-4">
                    <p>Você não pode:</p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>Usar o site para qualquer propósito ilegal ou não autorizado</li>
                      <li>Tentar obter acesso não autorizado ao site ou seus sistemas</li>
                      <li>Interferir ou interromper o funcionamento do site</li>
                      <li>Copiar, reproduzir ou distribuir conteúdo sem autorização</li>
                      <li>Usar o site de forma que possa danificar ou sobrecarregar nossos servidores</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-[#2b4053] mb-4">4. Propriedade Intelectual</h2>
                  <div className="text-gray-700 space-y-4">
                    <p>
                      Todo o conteúdo deste site, incluindo textos, gráficos, logotipos, imagens, 
                      vídeos e software, é propriedade da AMAX Soluções em Engenharia Ltda ou de 
                      seus fornecedores de conteúdo e está protegido por leis de direitos autorais.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-[#2b4053] mb-4">5. Serviços Profissionais</h2>
                  <div className="text-gray-700 space-y-4">
                    <p>
                      Os serviços de engenharia oferecidos pela AMAX são regidos por contratos 
                      específicos e estão sujeitos às normas técnicas e regulamentações aplicáveis. 
                      As informações no site são apenas para fins informativos e não constituem 
                      aconselhamento técnico específico.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-[#2b4053] mb-4">6. Limitação de Responsabilidade</h2>
                  <div className="text-gray-700 space-y-4">
                    <p>
                      A AMAX não será responsável por quaisquer danos diretos, indiretos, incidentais 
                      ou consequenciais decorrentes do uso ou incapacidade de usar este site, mesmo 
                      que tenhamos sido avisados da possibilidade de tais danos.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-[#2b4053] mb-4">7. Links para Sites de Terceiros</h2>
                  <div className="text-gray-700 space-y-4">
                    <p>
                      Nosso site pode conter links para sites de terceiros. Não somos responsáveis 
                      pelo conteúdo ou práticas de privacidade desses sites. Recomendamos que você 
                      leia os termos e políticas de privacidade de qualquer site de terceiros que visitar.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-[#2b4053] mb-4">8. Modificações dos Termos</h2>
                  <div className="text-gray-700 space-y-4">
                    <p>
                      Reservamo-nos o direito de modificar estes termos a qualquer momento. 
                      As alterações entrarão em vigor imediatamente após a publicação no site. 
                      Seu uso continuado do site após as alterações constitui aceitação dos novos termos.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-[#2b4053] mb-4">9. Lei Aplicável</h2>
                  <div className="text-gray-700 space-y-4">
                    <p>
                      Estes termos são regidos pelas leis brasileiras. Qualquer disputa será 
                      resolvida nos tribunais competentes de Uberlândia, Minas Gerais.
                    </p>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-[#2b4053] mb-4">10. Contato</h2>
                  <div className="text-gray-700 space-y-4">
                    <p>
                      Se você tiver dúvidas sobre estes Termos de Uso, entre em contato conosco:
                    </p>
                    <div className="bg-gray-50 rounded-lg p-6">
                      <p><strong>AMAX Soluções em Engenharia Ltda</strong></p>
                      <p>CNPJ: 57.079.854/0001-22</p>
                      <p>E-mail: contato@amaxengenharia.com.br</p>
                      <p>Telefone: (34) 99151-5822</p>
                      <p>Endereço: Rua Irma Dulce 67, Santa Mônica — Uberlândia-MG</p>
                      <p>Responsável Técnico: Eng. Marcus Henrique de Almeida Filho — CREA-MG 1422686523</p>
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

export default TermsOfUse;