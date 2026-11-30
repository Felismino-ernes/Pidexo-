import React from 'react';

export const PageLoader: React.FC = () => {
  return (
    <div className="flex min-h-[50vh] items-center justify-center px-4" role="status" aria-live="polite">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#E7ECEA] border-t-[#00A58F]" />
    </div>
  );
};
