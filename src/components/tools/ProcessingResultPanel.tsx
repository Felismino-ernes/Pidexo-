import React, { useEffect, useMemo } from 'react';
import { CheckCircle2, Download, Info, RotateCcw } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { formatFileSize } from '../../services/document/document.service';
import type { PdfProcessingResult } from '../../services/pdf/pdf-engine.interface';

interface ProcessingResultPanelProps {
  result: PdfProcessingResult;
  onReset: () => void;
}

export const ProcessingResultPanel: React.FC<ProcessingResultPanelProps> = ({
  result,
  onReset,
}) => {
  const { t } = useLanguage();

  const primaryUrl = useMemo(() => URL.createObjectURL(result.primaryFile.blob), [result]);

  const individualUrls = useMemo(() => {
    if (!result.individualFiles || result.individualFiles.length <= 1) return [];
    return result.individualFiles.map((file) => ({
      file,
      url: URL.createObjectURL(file.blob),
    }));
  }, [result]);

  useEffect(() => {
    return () => {
      URL.revokeObjectURL(primaryUrl);
      individualUrls.forEach((item) => URL.revokeObjectURL(item.url));
    };
  }, [primaryUrl, individualUrls]);

  const savedBytes = result.originalBytes - result.outputBytes;
  const reductionPercent =
    result.originalBytes > 0 && savedBytes > 0
      ? Math.round((savedBytes / result.originalBytes) * 100)
      : 0;

  return (
    <div className="rounded-2xl border border-[#D4EBE7] bg-[#ECF7F5] p-6 sm:p-8 space-y-6">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#00A58F] text-white">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h2 className="text-xl font-bold text-[#19283B]">{t.workspace.resultReadyTitle}</h2>
          <p className="mt-1 truncate text-sm font-medium text-[#19283B]">
            {result.primaryFile.fileName}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#4B5964] tabular-nums">
            <span>
              {t.workspace.originalSizeLabel}{' '}
              <strong className="font-semibold text-[#19283B]">
                {formatFileSize(result.originalBytes)}
              </strong>
            </span>
            <span>
              {t.workspace.outputSizeLabel}{' '}
              <strong className="font-semibold text-[#19283B]">
                {formatFileSize(result.outputBytes)}
              </strong>
            </span>
            {result.summaryNote === 'compressed' && reductionPercent > 0 && (
              <span className="font-semibold text-[#00A58F]">
                {t.workspace.sizeReducedBy} {reductionPercent}%
              </span>
            )}
          </div>
        </div>
      </div>

      {result.summaryNote === 'already-optimized' && (
        <div className="flex items-start gap-2.5 rounded-xl border border-[#D4EBE7] bg-white p-4 text-xs leading-relaxed text-[#4B5964]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#00A58F]" aria-hidden="true" />
          <span>{t.workspace.alreadyOptimizedNote}</span>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href={primaryUrl}
          download={result.primaryFile.fileName}
          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#19283B] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#243750] active:scale-[0.98]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>{t.workspace.downloadResult}</span>
        </a>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#D3DCD9] bg-white px-6 py-3 text-sm font-semibold text-[#19283B] transition-colors hover:bg-[#F5F7F6] cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>{t.workspace.startOver}</span>
        </button>
      </div>

      {individualUrls.length > 0 && (
        <div className="border-t border-[#D4EBE7] pt-4">
          <p className="mb-3 text-xs font-semibold text-[#19283B]">
            {t.workspace.downloadIndividual} ({individualUrls.length})
          </p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {individualUrls.map(({ file, url }) => (
              <a
                key={file.fileName}
                href={url}
                download={file.fileName}
                className="flex min-h-[42px] items-center justify-between gap-2 rounded-xl border border-[#D4EBE7] bg-white px-3.5 py-2 text-xs font-medium text-[#19283B] hover:border-[#00A58F]"
              >
                <span className="truncate">{file.fileName}</span>
                <span className="shrink-0 text-[#4B5964] tabular-nums">
                  {formatFileSize(file.sizeBytes)}
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
