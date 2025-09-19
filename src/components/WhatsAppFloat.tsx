import React from 'react';

const WhatsAppFloat = () => {
  const whatsappUrl = 'https://wa.me/5534991515822?text=Olá! Gostaria de falar com um engenheiro da AMAX.';

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 transition-all duration-300 transform hover:scale-110 z-40 animate-pulse"
      aria-label="Falar no WhatsApp"
    >
      <img 
        src="https://i.ibb.co/twnnjmVw/Icon-whats.png" 
        alt="WhatsApp"
        className="w-14 h-14 rounded-full"
      />
    </a>
  );
};

export default WhatsAppFloat;