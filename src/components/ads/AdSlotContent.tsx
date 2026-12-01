import React from 'react';
import { AdsterraBanner } from './AdsterraBanner';

export const AdSlotContent: React.FC<{ className?: string }> = ({ className = '' }) => {
  return <AdsterraBanner placement="content" className={className} />;
};
