import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { BookMarked, Menu, X, Search, Book, Milestone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SearchModal from './SearchModal';

const navLinks = [
  { name: 'Início', path: '/' },
  { name: 'Políticas', path: '/#policies' },
  { name: 'Referências', path: '/referencias' },
];

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  const handleNavClick = (path: string) => {
    setIsMenuOpen(false);
    if (path.includes('/#')) {
      const [basePath, hash] = path.split('#');
      if (location.pathname === basePath || basePath === '') {
        setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  };

  const activeLinkStyle = {
    color: '#38bdf8', // primary-400
  };

  const allNavLinks = [
    ...navLinks,
    { name: 'Glossário', path: '/glossario' },
    { name: 'Linha do Tempo', path: '/linha-do-tempo' },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-primary-950/95 text-white shadow-lg backdrop-blur-sm">
        <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
          <NavLink to="/" className="flex flex-shrink-0 items-center gap-2">
            <BookMarked className="h-8 w-8 text-primary-400" />
            <span className="text-lg font-bold tracking-tight sm:text-xl">Políticas Públicas em Saúde</span>
          </NavLink>

          <div className="flex items-center gap-1 sm:gap-3">
            <nav className="hidden lg:flex lg:items-center lg:gap-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path.split('#')[0]}
                  onClick={() => handleNavClick(link.path)}
                  end={link.path === '/'}
                  style={({ isActive }) => (isActive && !link.path.includes('#') ? activeLinkStyle : {})}
                  className="text-sm font-medium uppercase tracking-wider transition-colors hover:text-primary-400"
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            <div className="hidden h-6 w-px bg-white/20 lg:block"></div>

            <div className="flex items-center gap-1">
               <NavLink to="/glossario" title="Glossário" className="rounded-full p-2 transition-colors hover:bg-white/10 hover:text-primary-300">
                  <Book className="h-5 w-5" />
               </NavLink>
               <NavLink to="/linha-do-tempo" title="Linha do Tempo" className="rounded-full p-2 transition-colors hover:bg-white/10 hover:text-primary-300">
                  <Milestone className="h-5 w-5" />
               </NavLink>
              <button
                onClick={() => setIsSearchOpen(true)}
                aria-label="Pesquisar"
                className="rounded-full p-2 transition-colors hover:bg-white/10 hover:text-primary-300"
                title="Pesquisar"
              >
                <Search className="h-5 w-5" />
              </button>
            </div>

            <div className="lg:hidden">
              <button onClick={() => setIsMenuOpen(true)} aria-label="Abrir menu" className="p-2">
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
            className="fixed top-0 right-0 z-[60] h-screen w-full max-w-sm bg-primary-950 p-4 text-white lg:hidden"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMenuOpen(false)} aria-label="Fechar menu">
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="mt-8 flex flex-col items-center gap-8">
              {allNavLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path.split('#')[0]}
                  onClick={() => handleNavClick(link.path)}
                  end={link.path === '/'}
                  style={({ isActive }) => (isActive && !link.path.includes('#') ? activeLinkStyle : {})}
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
