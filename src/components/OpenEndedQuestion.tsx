import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface OpenEndedQuestionProps {
  question: string;
  answer: string;
}

const OpenEndedQuestion: React.FC<OpenEndedQuestionProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="py-6 border-b border-slate-200 dark:border-slate-700">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left flex justify-between items-start gap-4"
      >
        <p className="text-lg font-semibold text-slate-800 dark:text-slate-200 flex-1">{question}</p>
        {isOpen ? (
          <ChevronUp className="h-6 w-6 text-primary-500 flex-shrink-0" />
        ) : (
          <ChevronDown className="h-6 w-6 text-slate-500 flex-shrink-0" />
        )}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="mt-4 p-4 rounded-md bg-slate-100 dark:bg-slate-800 border-l-4 border-primary-500">
              <h4 className="font-bold text-primary-800 dark:text-primary-300">Gabarito Comentado</h4>
              <p className="text-slate-700 dark:text-slate-300 mt-1 whitespace-pre-line">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default OpenEndedQuestion;
