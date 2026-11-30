import React from 'react';
import { AdSlot } from '../common/AdSlot';

export const AdSlotContent: React.FC<{ className?: string }> = ({ className = '' }) => {
  return <AdSlot placement="content" className={className} />;
};
