import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, HelpCircle } from 'lucide-react';

interface Option {
  text: string;
  isCorrect: boolean;
}

interface MultipleChoiceQuestionProps {
  question: string;
  options: Option[];
  explanation: string;
  index: number;
}

const MultipleChoiceQuestion: React.FC<MultipleChoiceQuestionProps> = ({ question, options, explanation, index }) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleOptionClick = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIndex);
    setIsAnswered(true);
  };

  const getOptionClasses = (option: Option, optionIndex: number) => {
    let baseClasses = 'w-full text-left p-4 my-2 rounded-lg border-2 transition-all duration-300 flex items-center gap-3';

    if (!isAnswered) {
      return `${baseClasses} border-slate-300 bg-slate-100 hover:border-primary-500 hover:bg-primary-50 dark:border-slate-600 dark:bg-slate-700 dark:hover:border-primary-400 dark:hover:bg-slate-600`;
    }

    if (option.isCorrect) {
      return `${baseClasses} border-emerald-500 bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200`;
    }
    
    if (optionIndex === selectedOption && !option.isCorrect) {
      return `${baseClasses} border-red-500 bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-200`;
    }

    return `${baseClasses} border-slate-300 bg-slate-100 text-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-400 cursor-not-allowed`;
  };

  const getOptionIcon = (option: Option, optionIndex: number) => {
    if (!isAnswered) {
      return <HelpCircle className="h-5 w-5 text-slate-400 flex-shrink-0" />;
    }
    if (option.isCorrect) {
      return <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />;
    }
    if (optionIndex === selectedOption && !option.isCorrect) {
      return <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />;
    }
    return <div className="h-5 w-5 flex-shrink-0" />;
  };

  return (
    <div className="py-6 border-b border-slate-200 dark:border-slate-700">
      <p className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4">{question}</p>
      <div>
        {options.map((option, optionIndex) => (
          <button
            key={optionIndex}
            onClick={() => handleOptionClick(optionIndex)}
            className={getOptionClasses(option, optionIndex)}
            disabled={isAnswered}
          >
            {getOptionIcon(option, optionIndex)}
            <span className="flex-grow">{option.text}</span>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {isAnswered && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mt-4 p-4 rounded-md bg-slate-100 dark:bg-slate-800 border-l-4 border-primary-500"
          >
            <h4 className="font-bold text-primary-800 dark:text-primary-300">Gabarito Comentado</h4>
            <p className="text-slate-700 dark:text-slate-300 mt-1">{explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MultipleChoiceQuestion;
