import React from 'react';
import { Container } from '../common/Container';
import { AdSlot } from '../common/AdSlot';

export const AdSlotHeader: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <Container>
      <AdSlot placement="header" className={`my-4 ${className}`} />
    </Container>
  );
};
