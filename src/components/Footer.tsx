import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#2b4053] text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="md:col-span-2">
            <img 
              src="https://i.ibb.co/MmzqktS/Logo-png.png" 
              alt="AMAX Soluções em Engenharia"
              className="h-12 w-auto mb-6 filter brightness-0 invert"
            />
            <p className="text-white/80 mb-4 leading-relaxed">
              Excelência em Soluções de Engenharia Mecânica com foco em segurança, 
              conformidade normativa e responsabilidade técnica.
            </p>
            <div className="space-y-2 text-sm text-white/70">
              <p>AMAX Soluções em Engenharia Ltda</p>
              <p>CNPJ: 57.079.854/0001-22</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-[#cc9933]">Links Úteis</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="/politica-privacidade"
                  className="text-white/80 hover:text-[#cc9933] transition-colors"
                >
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a
                  href="/termos-uso"
                  className="text-white/80 hover:text-[#cc9933] transition-colors"
                >
                  Termos de Uso
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-[#cc9933]">Contato</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#cc9933]" />
                <span className="text-white/80">(34) 99151-5822</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#cc9933]" />
                <div className="text-white/80 text-sm space-y-1">
                  <div>contato@amaxengenharia.com.br</div>
                  <div>anamartins@amaxengenharia.com.br</div>
                  <div>marcusalmeida@amaxengenharia.com.br</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#cc9933] mt-0.5" />
                <span className="text-white/80 text-sm">
                  Rua Irma Dulce 67<br />
                  Santa Mônica — Uberlândia-MG
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Responsible Technical */}
        <div className="border-t border-white/20 pt-8 mb-8">
          <div className="bg-white/10 rounded-lg p-4 text-center">
            <h4 className="font-bold text-[#cc9933] mb-2">Responsável Técnico</h4>
            <p className="text-white/90">
              Eng. Marcus Henrique de Almeida Filho — CREA-MG 1422686523
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/20 pt-8 text-center">
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} AMAX Soluções em Engenharia Ltda. 
            Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;