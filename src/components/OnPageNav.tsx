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
    <div className="sticky top-24 pl-8">
      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-md dark:border-slate-700 dark:bg-slate-800">
        <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-slate-100">Nesta Página</h3>
        <ul className="mt-4 space-y-1">
          {summary.map((item) => {
            const id = item.href.substring(1);
            const isActive = activeSection === id;
            return (
              <li key={item.title}>
                <a
                  href={item.href}
                  className={`block rounded-md px-3 py-2 text-sm transition-colors duration-200 ${
                    isActive
                      ? 'bg-primary-500 font-semibold text-white'
                      : 'text-slate-600 hover:bg-slate-200/50 hover:text-primary-600 dark:text-white/80 dark:hover:bg-slate-700 dark:hover:text-white'
                  }`}
                >
                  {item.title}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default OnPageNav;
