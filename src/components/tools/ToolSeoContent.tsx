import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, ChevronDown } from 'lucide-react';
import { getToolById } from '../../config/tools.config';
import { useLanguage } from '../../contexts/LanguageContext';
import { getToolPagesBundle } from '../../services/i18n/tool-pages';
import type { ToolDefinition } from '../../types/tool.types';
import { ToolCard } from './ToolCard';

interface ToolSeoContentProps {
  tool: ToolDefinition;
}

export const ToolSeoContent: React.FC<ToolSeoContentProps> = ({ tool }) => {
  const { locale } = useLanguage();
  const bundle = getToolPagesBundle(locale);
  const content = bundle.tools[tool.id];
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const relatedTools = tool.relatedToolIds
    .map((id) => getToolById(id))
    .filter((item): item is ToolDefinition => Boolean(item));

  return (
    <div className="space-y-12 border-t border-[#E7ECEA] pt-10">
      {/* Step-by-step Instructions */}
      <section aria-labelledby="tool-steps-heading" className="space-y-5">
        <h2 id="tool-steps-heading" className="text-xl font-bold text-[#19283B] sm:text-2xl">
          {bundle.ui.stepsTitle}
        </h2>
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {content.steps.map((stepText, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3.5 rounded-xl border border-[#E7ECEA] bg-white p-4"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#00A58F] text-xs font-bold text-white tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <p className="text-sm leading-relaxed text-[#19283B]">{stepText}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Benefits & Limitations */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#E7ECEA] bg-white p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#19283B]">{bundle.ui.benefitsTitle}</h2>
          <ul className="space-y-3">
            {content.benefits.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4B5964]">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#00A58F]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#E7ECEA] bg-[#F5F7F6] p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#19283B]">{bundle.ui.limitationsTitle}</h2>
          <ul className="space-y-3">
            {content.limitations.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4B5964]">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#4B5964]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Original Editorial Guide */}
      <section aria-labelledby="tool-editorial-heading" className="rounded-2xl border border-[#E7ECEA] bg-white p-6 sm:p-8 space-y-4">
        <h2 id="tool-editorial-heading" className="text-xl font-bold text-[#19283B]">
          {content.editorialTitle}
        </h2>
        <div className="space-y-3 text-sm leading-relaxed text-[#4B5964] sm:text-base">
          {content.editorialParagraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Accessible FAQ Accordion */}
      <section aria-labelledby="tool-faq-heading" className="space-y-4">
        <h2 id="tool-faq-heading" className="text-xl font-bold text-[#19283B] sm:text-2xl">
          {bundle.ui.faqTitle}
        </h2>
        <div className="divide-y divide-[#E7ECEA] rounded-2xl border border-[#E7ECEA] bg-white">
          {content.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            const panelId = `faq-panel-${tool.id}-${idx}`;
            const buttonId = `faq-btn-${tool.id}-${idx}`;

            return (
              <div key={idx}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#19283B] hover:bg-[#F5F7F6] transition-colors cursor-pointer sm:text-base"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#4B5964] transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#00A58F]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 pb-5 text-sm leading-relaxed text-[#4B5964]"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Related Tools Internal Linking */}
      {relatedTools.length > 0 && (
        <section aria-labelledby="related-tools-heading" className="space-y-5">
          <div>
            <h2 id="related-tools-heading" className="text-xl font-bold text-[#19283B] sm:text-2xl">
              {bundle.ui.relatedTitle}
            </h2>
            <p className="mt-1 text-sm text-[#4B5964]">{bundle.ui.relatedSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {relatedTools.map((rel) => (
              <ToolCard key={rel.id} tool={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
