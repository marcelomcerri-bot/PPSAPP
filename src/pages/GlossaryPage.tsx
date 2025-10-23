import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { BookText, Search } from 'lucide-react';
import { glossaryData } from '../data/glossaryAndTimeline';

const GlossaryPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeLetter, setActiveLetter] = useState<string | null>(null);

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  const filteredData = useMemo(() => {
    let data = glossaryData;

    if (activeLetter) {
      data = data.filter(item => item.term.toUpperCase().startsWith(activeLetter));
    }

    if (searchTerm.trim() !== '') {
      const lowerCaseSearchTerm = searchTerm.toLowerCase();
      data = data.filter(
        item =>
          item.term.toLowerCase().includes(lowerCaseSearchTerm) ||
          item.definition.toLowerCase().includes(lowerCaseSearchTerm)
      );
    }

    return data;
  }, [searchTerm, activeLetter]);

  const handleLetterClick = (letter: string) => {
    setActiveLetter(prev => (prev === letter ? null : letter));
    setSearchTerm('');
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <BookText className="mx-auto h-12 w-12 text-primary-500" />
          <h1 className="mt-4 font-serif text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
            Glossário de Termos
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
            Navegue pelos conceitos e termos mais importantes das políticas de saúde pública no Brasil.
          </p>
        </motion.header>

        <div className="sticky top-20 z-40 mt-12 bg-slate-50/80 py-4 backdrop-blur-sm dark:bg-slate-950/80">
          <div className="relative mx-auto w-full max-w-2xl">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Pesquisar termo ou definição..."
              className="w-full rounded-full border border-slate-300 bg-white py-3 pl-12 pr-4 text-slate-900 placeholder-slate-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/50 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-primary-500"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setActiveLetter(null);
              }}
            />
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-1">
            {alphabet.map(letter => (
              <button
                key={letter}
                onClick={() => handleLetterClick(letter)}
                className={`flex h-8 w-8 items-center justify-center rounded-md text-sm font-semibold transition-colors ${
                  activeLetter === letter
                    ? 'bg-primary-500 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-primary-200 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-primary-800'
                }`}
              >
                {letter}
              </button>
            ))}
             <button
                onClick={() => setActiveLetter(null)}
                className={`rounded-md px-3 py-1 text-sm font-semibold transition-colors ${
                  !activeLetter
                    ? 'bg-primary-500 text-white'
                    : 'bg-slate-200 text-slate-700 hover:bg-primary-200 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-primary-800'
                }`}
              >
                Todos
              </button>
          </div>
        </div>

        <main className="mt-8">
          {filteredData.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredData.map((item, index) => (
                <motion.div
                  key={item.term}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
                >
                  <h3 className="font-serif text-xl font-bold text-primary-800 dark:text-primary-300">{item.term}</h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">{item.definition}</p>
                  <p className="mt-4 text-xs font-medium uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Fonte: {item.source}
                  </p>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <p className="text-lg text-slate-500">Nenhum termo encontrado.</p>
              <p className="text-slate-400">Tente ajustar sua busca ou filtro.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default GlossaryPage;
