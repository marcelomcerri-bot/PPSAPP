import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-950 text-white">
      <div className="container mx-auto py-6 px-4 text-center text-sm">
        <p>&copy; {currentYear} Políticas Públicas para Enfermagem</p>
        <p className="mt-1 text-gray-400">Desenvolvido e idealizado por Marcelo Marques Cerri</p>
      </div>
    </footer>
  );
};

export default Footer;
