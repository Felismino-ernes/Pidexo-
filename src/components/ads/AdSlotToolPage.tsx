import React from 'react';
import { AdsterraBanner } from './AdsterraBanner';

export const AdSlotToolPage: React.FC<{ className?: string }> = ({ className = '' }) => {
  return <AdsterraBanner placement="tool-page" className={`my-8 ${className}`} />;
};
