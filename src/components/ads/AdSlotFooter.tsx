import React from 'react';
import { Container } from '../common/Container';
import { AdSlot } from '../common/AdSlot';

export const AdSlotFooter: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <Container>
      <AdSlot placement="footer" className={`my-6 ${className}`} />
    </Container>
  );
};
