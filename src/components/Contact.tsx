import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Instagram, 
  Linkedin, 
  MessageSquare,
  Send 
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const whatsappUrl = 'https://wa.me/5534991515822';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const whatsappMessage = `Olá! Meu nome é ${formData.name}.%0A%0AEmail: ${formData.email}%0A%0AMensagem: ${formData.message}`;
    const whatsappUrl = `https://wa.me/5534991515822?text=${whatsappMessage}`;
    
    window.open(whatsappUrl, '_blank');
    
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-heading font-bold text-[#2b4053] mb-6 uppercase">
            ENTRE EM CONTATO
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Estamos prontos para atender suas necessidades em engenharia. 
            Entre em contato conosco através dos canais abaixo.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  <MessageSquare className="w-6 h-6 text-[#cc9933] mr-3" />
                  <h3 className="font-bold text-[#2b4053]">WhatsApp</h3>
                </div>
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-[#cc9933] transition-colors"
                >
                  (34) 9 9151-5822
                </a>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  <Phone className="w-6 h-6 text-[#cc9933] mr-3" />
                  <h3 className="font-bold text-[#2b4053]">Telefone</h3>
                </div>
                <a 
                  href="tel:+5534991515822"
                  className="text-gray-600 hover:text-[#cc9933] transition-colors"
                >
                  (34) 99151-5822
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-start mb-4">
                <Mail className="w-6 h-6 text-[#cc9933] mr-3 mt-1" />
                <div className="flex-1">
                  <h3 className="font-bold text-[#2b4053] mb-2">E-mails</h3>
                  <div className="space-y-1">
                    <a 
                      href="mailto:contato@amaxengenharia.com.br"
                      className="block text-gray-600 hover:text-[#cc9933] transition-colors"
                    >
                      contato@amaxengenharia.com.br
                    </a>
                    <a 
                      href="mailto:anamartins@amaxengenharia.com.br"
                      className="block text-gray-600 hover:text-[#cc9933] transition-colors"
                    >
                      anamartins@amaxengenharia.com.br
                    </a>
                    <a 
                      href="mailto:marcusalmeida@amaxengenharia.com.br"
                      className="block text-gray-600 hover:text-[#cc9933] transition-colors"
                    >
                      marcusalmeida@amaxengenharia.com.br
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-start mb-4">
                <MapPin className="w-6 h-6 text-[#cc9933] mr-3 mt-1" />
                <div>
                  <h3 className="font-bold text-[#2b4053] mb-2">Endereço</h3>
                  <p className="text-gray-600">
                    Rua Irma Dulce 67<br />
                    Santa Mônica — Uberlândia-MG
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="font-bold text-[#2b4053] mb-4">Redes Sociais</h3>
              <div className="flex gap-4">
                <a 
                  href="https://www.instagram.com/amaxengenharia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#cc9933] hover:bg-[#b8841f] text-white p-3 rounded-lg transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.linkedin.com/company/amax-solu%C3%A7%C3%B5es-em-engenharia/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#cc9933] hover:bg-[#b8841f] text-white p-3 rounded-lg transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="bg-[#2b4053] text-white rounded-2xl p-6">
              <h3 className="font-bold mb-2">Responsável Técnico</h3>
              <p className="text-white/90">
                Eng. Marcus Henrique de Almeida Filho<br />
                CREA-MG 1422686523
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-[#2b4053] mb-6 uppercase">
              ENVIE SUA MENSAGEM
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-[#2b4053] mb-2">
                  Nome *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#cc9933] focus:border-transparent transition-colors"
                  placeholder="Seu nome completo"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#2b4053] mb-2">
                  E-mail *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#cc9933] focus:border-transparent transition-colors"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-[#2b4053] mb-2">
                  Mensagem *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#cc9933] focus:border-transparent transition-colors resize-none"
                  placeholder="Descreva sua necessidade ou dúvida..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#cc9933] hover:bg-[#b8841f] text-white px-6 py-3 rounded-lg font-semibold inline-flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-105"
              >
                Enviar Mensagem
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>

        {/* Instagram Feed Callout */}
        <div className="mt-16 bg-gradient-to-r from-[#2b4053] to-[#cc9933] rounded-2xl overflow-hidden shadow-2xl">
          <div className="grid lg:grid-cols-2 gap-12 p-8 lg:p-12 items-center">
            {/* Left Side - Content */}
            <div className="text-white space-y-6">
              <h3 className="text-3xl lg:text-4xl font-heading font-bold mb-6 uppercase leading-tight">
                CONFIRA TAMBÉM NOSSO INSTAGRAM
              </h3>
              <p className="text-white/90 mb-8 text-lg leading-relaxed">
                Acompanhe de perto o dia a dia dos serviços, além de conteúdos exclusivos 
                sobre nossas soluções em engenharia mecânica.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#cc9933] rounded-full"></div>
                  <span className="text-white/80">Projetos em andamento</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#cc9933] rounded-full"></div>
                  <span className="text-white/80">Dicas técnicas exclusivas</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#cc9933] rounded-full"></div>
                  <span className="text-white/80">Bastidores da engenharia</span>
                </div>
              </div>
              <a
                href="https://www.instagram.com/amaxengenharia"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#2b4053] hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center gap-3 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <Instagram size={24} />
                Seguir @amaxengenharia
              </a>
            </div>
            
            {/* Right Side - Image */}
            <div className="flex justify-center lg:justify-end">
              <img 
                src="https://i.ibb.co/pvGKCYDy/mockup-1.png" 
                alt="Instagram da AMAX Engenharia"
                className="w-auto h-96 lg:h-[450px] object-contain max-w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;