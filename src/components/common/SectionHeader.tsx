import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  action,
  className = '',
  as = 'h2',
}) => {
  const HeadingTag = as;

  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between ${className}`}>
      <div className="max-w-2xl">
        <HeadingTag
          className={
            as === 'h1'
              ? 'text-3xl font-extrabold tracking-tight text-[#19283B] sm:text-4xl'
              : 'text-2xl font-bold tracking-tight text-[#19283B] sm:text-3xl'
          }
        >
          {title}
        </HeadingTag>
        {subtitle && (
          <p className="mt-2 text-base leading-relaxed text-[#697782]">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};
