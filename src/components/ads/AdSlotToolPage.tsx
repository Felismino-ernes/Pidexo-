import React from 'react';
import { AdSlot } from '../common/AdSlot';

export const AdSlotToolPage: React.FC<{ className?: string }> = ({ className = '' }) => {
  return <AdSlot placement="tool-page" className={`my-8 ${className}`} />;
};
