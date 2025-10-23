import React from 'react';
import { useActiveSection } from '../hooks/useActiveSection';

interface SummaryItem {
  title: string;
  href: string;
}

interface OnPageNavProps {
  summary: SummaryItem[];
}

const OnPageNav: React.FC<OnPageNavProps> = ({ summary }) => {
  const sectionIds = summary.map(item => item.href.substring(1));
  const activeSection = useActiveSection(sectionIds);

  return (
    <nav className="sticky top-24 space-y-4 pl-8">
      <h3 className="font-serif text-lg font-bold text-slate-800 dark:text-slate-200">Nesta Página</h3>
      <ul className="space-y-2">
        {summary.map((item) => {
          const id = item.href.substring(1);
          const isActive = activeSection === id;
          return (
            <li key={item.title}>
              <a
                href={item.href}
                className={`block border-l-2 pl-4 text-sm transition-all duration-200 ${
                  isActive
                    ? 'border-primary-500 font-semibold text-primary-600 dark:border-primary-400 dark:text-primary-300'
                    : 'border-transparent text-slate-500 hover:border-slate-400 hover:text-slate-800 dark:text-slate-400 dark:hover:border-slate-500 dark:hover:text-slate-200'
                }`}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default OnPageNav;
