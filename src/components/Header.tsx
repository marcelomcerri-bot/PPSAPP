import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { BookMarked, Menu, X, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SearchModal from './SearchModal';

const navLinks = [
  { name: 'Início', path: '/' },
  { name: 'Estatuto do Idoso', path: '/estatuto-do-idoso' },
  { name: 'PNAISH', path: '/pnaish' },
  { name: 'PNH', path: '/pnh' },
  { name: 'PNPS', path: '/pnps' },
  { name: 'PNSTT', path: '/pnstt' },
  { name: 'SUS', path: '/sus' },
  { name: 'Pessoa Idosa', path: '/politicas-da-pessoa-idosa', shortName: true },
  { name: 'Referências', path: '/referencias' },
];

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const activeLinkStyle = {
    color: '#60a5fa', // primary-400
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-primary-950/95 text-white shadow-lg backdrop-blur-sm">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
          <NavLink to="/" className="flex items-center gap-2">
            <BookMarked className="h-8 w-8 text-primary-400" />
            <span className="text-lg font-bold tracking-tight sm:text-xl">Políticas de Saúde</span>
          </NavLink>

          <div className="flex items-center gap-4">
            <nav className="hidden lg:flex lg:items-center lg:gap-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.path === '/'}
                  style={({ isActive }) => (isActive ? activeLinkStyle : {})}
                  className="text-sm font-medium uppercase tracking-wider transition-colors hover:text-primary-400"
                >
                  {link.shortName ? 'P. Idosa' : link.name}
                </NavLink>
              ))}
            </nav>

            <button
              onClick={() => setIsSearchOpen(true)}
              aria-label="Pesquisar"
              className="p-2 transition-colors hover:text-primary-400"
            >
              <Search className="h-5 w-5" />
            </button>

            <div className="lg:hidden">
              <button onClick={() => setIsMenuOpen(true)} aria-label="Abrir menu">
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 right-0 z-[60] h-screen w-full max-w-sm bg-primary-950 p-4 lg:hidden"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMenuOpen(false)} aria-label="Fechar menu">
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="mt-8 flex flex-col items-center gap-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.path === '/'}
                  onClick={() => setIsMenuOpen(false)}
                  style={({ isActive }) => (isActive ? activeLinkStyle : {})}
                  className="text-xl font-medium uppercase tracking-wider transition-colors hover:text-primary-400"
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

export default Header;
