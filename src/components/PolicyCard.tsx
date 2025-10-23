import React from 'react';
import { NavLink } from 'react-router-dom';
import { LucideProps } from 'lucide-react';

interface PolicyCardProps {
  title: string;
  path: string;
  icon: React.ComponentType<LucideProps>;
  description: string;
}

const PolicyCard: React.FC<PolicyCardProps> = ({ title, path, icon: Icon, description }) => {
  return (
    <NavLink
      to={path}
      className="group block h-full rounded-lg bg-white p-6 shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 dark:bg-slate-800"
    >
      <div className="flex items-center gap-4">
        <div className="rounded-lg bg-primary-100 p-3 dark:bg-primary-900/50">
          <Icon className="h-6 w-6 text-primary-600 dark:text-primary-300" />
        </div>
        <h3 className="font-serif text-xl font-bold text-primary-900 dark:text-white">{title}</h3>
      </div>
      <p className="mt-4 text-gray-600 dark:text-slate-300">{description}</p>
    </NavLink>
  );
};

export default PolicyCard;
