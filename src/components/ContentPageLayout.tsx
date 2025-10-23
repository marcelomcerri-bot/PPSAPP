import React from 'react';
import OnPageNav from './OnPageNav';

interface SummaryItem {
  title: string;
  href: string;
}

interface ContentPageLayoutProps {
  children: React.ReactNode;
  summary: SummaryItem[];
}

const ContentPageLayout: React.FC<ContentPageLayoutProps> = ({ children, summary }) => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative flex justify-center">
        <div className="w-full max-w-4xl lg:max-w-none lg:flex-1">{children}</div>
        <div className="hidden lg:block lg:w-64 xl:w-72">
          <OnPageNav summary={summary} />
        </div>
      </div>
    </div>
  );
};

export default ContentPageLayout;
