import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search, FileText } from 'lucide-react';
import { allPolicies } from '../data/content';
import { NavLink, useNavigate } from 'react-router-dom';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchResult {
  policyTitle: string;
  sectionTitle: string;
  path: string;
  snippet: string;
}

const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!searchTerm.trim()) {
      setResults([]);
      return;
    }

    const search = () => {
      const lowerCaseSearchTerm = searchTerm.toLowerCase();
      const allResults: SearchResult[] = [];

      allPolicies.forEach(policy => {
        policy.content.sections.forEach(section => {
          const sectionText = [
            section.title,
            ...section.content,
            ...(section.points?.map(p => p.replace(/<[^>]*>?/gm, '')) || [])
          ].join(' ').toLowerCase();

          if (sectionText.includes(lowerCaseSearchTerm)) {
            const index = sectionText.indexOf(lowerCaseSearchTerm);
            const start = Math.max(0, index - 30);
            const end = Math.min(sectionText.length, index + lowerCaseSearchTerm.length + 30);
            let snippet = sectionText.substring(start, end);
            
            snippet = snippet.replace(
              new RegExp(searchTerm, 'gi'),
              (match) => `<mark class="bg-primary-200 dark:bg-primary-700 rounded">${match}</mark>`
            );

            allResults.push({
              policyTitle: policy.title,
              sectionTitle: section.title,
              path: `${policy.path}#${section.id}`,
              snippet: `...${snippet}...`
            });
          }
        });
      });
      setResults(allResults);
    };

    const debounceSearch = setTimeout(search, 300);
    return () => clearTimeout(debounceSearch);
  }, [searchTerm]);
  
  const handleResultClick = (path: string) => {
    navigate(path);
    onClose();
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/50 p-4 pt-[10vh]"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: -20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: -20 }}
            className="relative w-full max-w-2xl rounded-lg bg-white shadow-2xl dark:bg-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center border-b border-slate-200 p-4 dark:border-slate-700">
              <Search className="h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Pesquisar em todos os tópicos..."
                className="w-full bg-transparent p-2 text-slate-800 placeholder-slate-400 focus:outline-none dark:text-slate-200"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                autoFocus
              />
              <button
                onClick={onClose}
                className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-200"
                aria-label="Fechar pesquisa"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[60vh] overflow-y-auto">
              {results.length > 0 ? (
                <ul>
                  {results.map((result, index) => (
                    <li key={index}>
                      <a
                        href={result.path}
                        onClick={(e) => {
                          e.preventDefault();
                          handleResultClick(result.path);
                        }}
                        className="block border-b border-slate-100 p-4 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-700/50"
                      >
                        <div className="flex items-center gap-3">
                          <FileText className="h-5 w-5 flex-shrink-0 text-primary-500" />
                          <div>
                            <p className="font-semibold text-primary-700 dark:text-primary-300">
                              {result.policyTitle} &gt; {result.sectionTitle.replace(/^\d+\.\s*/, '')}
                            </p>
                            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400" dangerouslySetInnerHTML={{ __html: result.snippet }} />
                          </div>
                        </div>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="p-16 text-center">
                  <p className="text-slate-500">
                    {searchTerm ? 'Nenhum resultado encontrado.' : 'Digite algo para começar a pesquisar.'}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchModal;
