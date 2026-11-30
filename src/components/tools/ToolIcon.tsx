import React from 'react';
import {
  Combine,
  FileImage,
  FileOutput,
  FileText,
  Image,
  LayoutGrid,
  Minimize2,
  RotateCw,
  Scissors,
  Trash2,
} from 'lucide-react';
import type { ToolId } from '../../types/tool.types';

interface ToolIconProps {
  toolId: ToolId;
  className?: string;
}

export const ToolIcon: React.FC<ToolIconProps> = ({ toolId, className = 'h-5 w-5' }) => {
  switch (toolId) {
    case 'compress-pdf':
      return <Minimize2 className={className} aria-hidden="true" />;
    case 'merge-pdf':
      return <Combine className={className} aria-hidden="true" />;
    case 'split-pdf':
      return <Scissors className={className} aria-hidden="true" />;
    case 'pdf-to-word':
      return <FileText className={className} aria-hidden="true" />;
    case 'word-to-pdf':
      return <FileOutput className={className} aria-hidden="true" />;
    case 'jpg-to-pdf':
      return <Image className={className} aria-hidden="true" />;
    case 'pdf-to-jpg':
      return <FileImage className={className} aria-hidden="true" />;
    case 'rotate-pdf':
      return <RotateCw className={className} aria-hidden="true" />;
    case 'organize-pdf':
      return <LayoutGrid className={className} aria-hidden="true" />;
    case 'remove-pages':
      return <Trash2 className={className} aria-hidden="true" />;
  }
};
