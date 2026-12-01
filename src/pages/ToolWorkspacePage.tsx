import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Info,
  Loader2,
  Play,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import { useParams } from 'react-router-dom';
import { AdsterraBanner } from '../components/ads';
import { Container } from '../components/common/Container';
import { Breadcrumb } from '../components/navigation/Breadcrumb';
import { FileDropzone } from '../components/tools/FileDropzone';
import {
  type EditablePageItem,
  PageThumbnailGrid,
} from '../components/tools/PageThumbnailGrid';
import { ProcessingResultPanel } from '../components/tools/ProcessingResultPanel';
import { ToolIcon } from '../components/tools/ToolIcon';
import { ToolSeoContent } from '../components/tools/ToolSeoContent';
import {
  ROUTES,
  getPageRoute,
  getToolAlternates,
  getToolRoute,
  resolveToolIdByExactSlug,
} from '../config/routes.config';
import { getToolById, getToolBySlug } from '../config/tools.config';
import { useLanguage } from '../contexts/LanguageContext';
import { useWorkspaceStatus } from '../contexts/WorkspaceStatusContext';
import { useSeo } from '../hooks/useSeo';
import { useOnlineStatus } from '../services/pwa/useOnlineStatus';
import { getTranslations, isSupportedLocale } from '../services/i18n/i18n.service';
import { getToolPagesBundle } from '../services/i18n/tool-pages';
import { getOrigin } from '../services/seo/seo.service';
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildWebApplicationSchema,
} from '../services/seo/structured-data.service';
import type { PdfProcessingResult, PageThumbnail } from '../services/pdf/pdf-engine.interface';
import { classifyPdfError, PdfProcessingError } from '../services/pdf/pdf-errors';
import { inspectPdfDocument, renderPdfThumbnails } from '../services/pdf/pdf-renderer.service';
import type { CompressionMode } from '../services/pdf/processors/compress-pdf.processor';
import type { ImagePageLayout } from '../services/pdf/processors/jpg-to-pdf.processor';
import type { JpgExportQuality } from '../services/pdf/processors/pdf-to-jpg.processor';
import type { RotationAngle } from '../services/pdf/processors/rotate-pdf.processor';
import type { SplitMode } from '../services/pdf/processors/split-pdf.processor';
import type { QueuedDocument } from '../types/document.types';
import type { SupportedLocale } from '../types/i18n.types';
import NotFoundPage from './NotFoundPage';

export default function ToolWorkspacePage() {
  const {
    locale: routeLocale,
    slug,
    toolSlug,
    toolId: legacyToolId,
  } = useParams<{
    locale?: string;
    slug?: string;
    toolSlug?: string;
    toolId?: string;
  }>();
  const { locale: contextLocale, setLocale } = useLanguage();
  const isOnline = useOnlineStatus();
  const { setProcessingDocument } = useWorkspaceStatus();

  const hasValidRouteLocale = !routeLocale || isSupportedLocale(routeLocale);
  const activeLocale: SupportedLocale =
    routeLocale && isSupportedLocale(routeLocale) ? routeLocale : contextLocale;

  // Sync context locale when navigating directly to a localized URL
  useEffect(() => {
    if (routeLocale && isSupportedLocale(routeLocale) && routeLocale !== contextLocale) {
      setLocale(routeLocale);
    }
  }, [routeLocale, contextLocale, setLocale]);

  const activeToolSlug = slug ?? toolSlug;
  const resolvedToolId = activeToolSlug
    ? resolveToolIdByExactSlug(activeLocale, activeToolSlug)
    : undefined;
  const tool = hasValidRouteLocale
    ? resolvedToolId
      ? getToolById(resolvedToolId)
      : getToolBySlug(legacyToolId)
    : undefined;

  const activeT = getTranslations(activeLocale);
  const toolPageBundle = getToolPagesBundle(activeLocale);
  const localized = tool ? activeT.tools[tool.id] : undefined;
  const pageContent = tool ? toolPageBundle.tools[tool.id] : undefined;

  const [documents, setDocuments] = useState<QueuedDocument[]>([]);
  const [isInspecting, setIsInspecting] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] = useState<PdfProcessingResult | null>(null);

  useEffect(() => {
    setProcessingDocument(isInspecting || isProcessing);
    return () => setProcessingDocument(false);
  }, [isInspecting, isProcessing, setProcessingDocument]);

  // Inspection / thumbnail state
  const [pageCount, setPageCount] = useState<number>(0);
  const [thumbnails, setThumbnails] = useState<PageThumbnail[]>([]);

  // Tool-specific options
  const [splitMode, setSplitMode] = useState<SplitMode>('ranges');
  const [splitRangeText, setSplitRangeText] = useState('1-1');

  const [rotationAngle, setRotationAngle] = useState<RotationAngle>(90);
  const [rotateTarget, setRotateTarget] = useState<'all' | 'selected'>('all');
  const [selectedPages, setSelectedPages] = useState<number[]>([]);

  const [editablePages, setEditablePages] = useState<EditablePageItem[]>([]);
  const [jpgToPdfLayout, setJpgToPdfLayout] = useState<ImagePageLayout>('auto');
  const [pdfToJpgQuality, setPdfToJpgQuality] = useState<JpgExportQuality>('standard');
  const [compressMode, setCompressMode] = useState<CompressionMode>('structural');

  const origin = getOrigin();
  const toolCanonicalPath = tool ? getToolRoute(tool.id, activeLocale) : ROUTES.TOOLS;

  const toolStructuredData =
    tool && localized && pageContent && hasValidRouteLocale
      ? [
          ...(tool.isImplemented
            ? [
                buildWebApplicationSchema({
                  baseUrl: origin,
                  locale: activeLocale,
                  name: pageContent.h1,
                  description: pageContent.seoDescription,
                  path: toolCanonicalPath,
                  featureList: pageContent.benefits,
                }),
              ]
            : []),
          buildBreadcrumbSchema(origin, [
            {
              label: toolPageBundle.ui.breadcrumbHome,
              path: getPageRoute('home', activeLocale),
            },
            {
              label: toolPageBundle.ui.breadcrumbTools,
              path: getPageRoute('tools', activeLocale),
            },
            { label: localized.title, path: toolCanonicalPath },
          ]),
          ...(pageContent.faqs.length > 0 ? [buildFaqSchema(pageContent.faqs)] : []),
        ]
      : undefined;

  useSeo({
    title: pageContent ? pageContent.seoTitle : `${activeT.notFound.title} — PIDEXO`,
    description: pageContent ? pageContent.seoDescription : activeT.notFound.description,
    canonicalPath: toolCanonicalPath,
    noIndex: !tool || !hasValidRouteLocale,
    alternates: tool ? getToolAlternates(tool.id) : undefined,
    structuredData: toolStructuredData,
  });

  const translatePdfError = (err: PdfProcessingError): string => {
    switch (err.code) {
      case 'ENCRYPTED_PDF':
        return activeT.workspace.processingErrors.encryptedPdf;
      case 'CORRUPTED_PDF':
        return activeT.workspace.processingErrors.corruptedPdf;
      case 'EMPTY_SELECTION':
        return activeT.workspace.processingErrors.emptySelection;
      case 'INVALID_RANGE':
        return activeT.workspace.processingErrors.invalidRange;
      case 'ALL_PAGES_REMOVED':
        return activeT.workspace.processingErrors.allPagesRemoved;
      case 'IMAGE_DECODE_ERROR':
        return activeT.workspace.processingErrors.imageDecodeError;
      default:
        return activeT.workspace.processingErrors.unknownError;
    }
  };

  const resetAllState = () => {
    setDocuments([]);
    setResult(null);
    setErrorMessage(null);
    setProgress(0);
    setPageCount(0);
    setThumbnails([]);
    setSelectedPages([]);
    setEditablePages([]);
  };

  // Reset workspace state whenever switching tools
  useEffect(() => {
    resetAllState();
  }, [tool?.id]);

  // Inspect PDF & render thumbnails when a single-PDF tool loads a file
  useEffect(() => {
    if (!tool || !tool.isImplemented) return;

    const needsInspection =
      tool.id === 'split-pdf' ||
      tool.id === 'rotate-pdf' ||
      tool.id === 'organize-pdf' ||
      tool.id === 'remove-pages' ||
      tool.id === 'pdf-to-jpg' ||
      tool.id === 'compress-pdf';

    if (!needsInspection || documents.length === 0) {
      setPageCount(0);
      setThumbnails([]);
      setSelectedPages([]);
      setEditablePages([]);
      return;
    }

    let cancelled = false;

    const runInspection = async () => {
      setIsInspecting(true);
      setErrorMessage(null);

      try {
        const doc = documents[0];
        const buffer = await doc.file.arrayBuffer();
        const bytes = new Uint8Array(buffer);

        const info = await inspectPdfDocument(bytes, doc.name);
        if (cancelled) return;

        setPageCount(info.pageCount);
        setSplitRangeText(info.pageCount > 1 ? `1-${Math.ceil(info.pageCount / 2)}` : '1');
        const allPages = Array.from({ length: info.pageCount }, (_, i) => i + 1);
        setSelectedPages(allPages);

        const needsThumbnails =
          tool.id === 'rotate-pdf' ||
          tool.id === 'organize-pdf' ||
          tool.id === 'remove-pages' ||
          tool.id === 'pdf-to-jpg';

        if (needsThumbnails) {
          const rendered = await renderPdfThumbnails(bytes, {
            scale: 0.32,
            fileName: doc.name,
          });
          if (cancelled) return;

          setThumbnails(rendered.thumbnails);
          setEditablePages(
            rendered.thumbnails.map((thumb) => ({
              id: `page-${thumb.pageNumber}`,
              pageNumber: thumb.pageNumber,
              dataUrl: thumb.dataUrl,
              extraRotation: 0,
            }))
          );
        }
      } catch (err) {
        if (!cancelled) {
          const classified = classifyPdfError(err, documents[0]?.name);
          setErrorMessage(translatePdfError(classified));
          setDocuments([]);
        }
      } finally {
        if (!cancelled) {
          setIsInspecting(false);
        }
      }
    };

    runInspection();

    return () => {
      cancelled = true;
    };
  }, [documents, tool?.id]);

  if (!hasValidRouteLocale || !tool || !localized || !pageContent) {
    return <NotFoundPage />;
  }

  const breadcrumbItems = [
    { label: toolPageBundle.ui.breadcrumbHome, to: getPageRoute('home', activeLocale) },
    { label: toolPageBundle.ui.breadcrumbTools, to: getPageRoute('tools', activeLocale) },
    { label: localized.title },
  ];

  const canProcess =
    tool.isImplemented &&
    documents.length >= tool.minFiles &&
    !isInspecting &&
    !isProcessing &&
    (tool.id !== 'rotate-pdf' || rotateTarget === 'all' || selectedPages.length > 0) &&
    (tool.id !== 'pdf-to-jpg' || selectedPages.length > 0) &&
    (tool.id !== 'organize-pdf' && tool.id !== 'remove-pages'
      ? true
      : editablePages.length > 0);

  const handleProcess = async () => {
    setErrorMessage(null);
    setProgress(5);
    setIsProcessing(true);

    try {
      let output: PdfProcessingResult;

      if (tool.id === 'merge-pdf') {
        const { mergePdfBuffers } = await import(
          '../services/pdf/processors/merge-pdf.processor'
        );
        const inputs = await Promise.all(
          documents.map(async (doc) => ({
            name: doc.name,
            bytes: new Uint8Array(await doc.file.arrayBuffer()),
          }))
        );
        output = await mergePdfBuffers(inputs, setProgress);
      } else if (tool.id === 'split-pdf') {
        const { splitPdfBuffer } = await import(
          '../services/pdf/processors/split-pdf.processor'
        );
        const bytes = new Uint8Array(await documents[0].file.arrayBuffer());
        output = await splitPdfBuffer(
          bytes,
          documents[0].name,
          { mode: splitMode, rangeText: splitRangeText },
          setProgress
        );
      } else if (tool.id === 'rotate-pdf') {
        const { rotatePdfBuffer } = await import(
          '../services/pdf/processors/rotate-pdf.processor'
        );
        const bytes = new Uint8Array(await documents[0].file.arrayBuffer());
        output = await rotatePdfBuffer(
          bytes,
          documents[0].name,
          {
            angle: rotationAngle,
            selectedPages: rotateTarget === 'all' ? undefined : selectedPages,
          },
          setProgress
        );
      } else if (tool.id === 'organize-pdf' || tool.id === 'remove-pages') {
        const { organizePdfBuffer } = await import(
          '../services/pdf/processors/organize-pdf.processor'
        );
        const bytes = new Uint8Array(await documents[0].file.arrayBuffer());
        output = await organizePdfBuffer(
          bytes,
          documents[0].name,
          editablePages.map((p) => ({
            pageNumber: p.pageNumber,
            extraRotation: p.extraRotation,
          })),
          tool.id === 'remove-pages' ? 'editado' : 'organizado',
          setProgress
        );
      } else if (tool.id === 'jpg-to-pdf') {
        const { imagesToPdf } = await import(
          '../services/pdf/processors/jpg-to-pdf.processor'
        );
        output = await imagesToPdf(
          documents.map((d) => d.file),
          { layout: jpgToPdfLayout },
          setProgress
        );
      } else if (tool.id === 'pdf-to-jpg') {
        const { pdfToJpgBuffers } = await import(
          '../services/pdf/processors/pdf-to-jpg.processor'
        );
        const bytes = new Uint8Array(await documents[0].file.arrayBuffer());
        output = await pdfToJpgBuffers(
          bytes,
          documents[0].name,
          { selectedPages, quality: pdfToJpgQuality },
          setProgress
        );
      } else {
        const { compressPdfBuffer } = await import(
          '../services/pdf/processors/compress-pdf.processor'
        );
        const bytes = new Uint8Array(await documents[0].file.arrayBuffer());
        output = await compressPdfBuffer(
          bytes,
          documents[0].name,
          { mode: compressMode },
          setProgress
        );
      }

      setResult(output);
    } catch (err) {
      const classified = classifyPdfError(err, documents[0]?.name);
      setErrorMessage(translatePdfError(classified));
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <section className="py-8 sm:py-12">
      <Container>
        <div className="mx-auto max-w-4xl space-y-10">
          {/* 1. Breadcrumb */}
          <Breadcrumb items={breadcrumbItems} />

          {/* 2. Clear H1 & 3. Human description */}
          <header className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
              style={{ backgroundColor: tool.accentBg, color: tool.accentColor }}
            >
              <ToolIcon toolId={tool.id} className="h-7 w-7" />
            </div>
            <div className="space-y-2.5">
              <h1 className="text-3xl font-extrabold tracking-tight text-[#19283B] sm:text-4xl">
                {pageContent.h1}
              </h1>
              <p className="text-base leading-relaxed text-[#4B5964] sm:text-lg">
                {pageContent.lead}
              </p>
              {tool.isImplemented && (
                <p className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#4B5964]">
                  <span>{localized.fileRequirementHint}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#008573] font-semibold">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{activeT.workspace.localExecutionLabel}</span>
                  </span>
                </p>
              )}
            </div>
          </header>

          {/* 4. Functional Tool Workspace (or transparent server-required notice for PDF <-> Word) */}
          {!tool.isImplemented ? (
            <div className="space-y-4">
              {!isOnline && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"
                >
                  <WifiOff className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
                  <span>{activeT.pwa.offlineServerToolNotice}</span>
                </div>
              )}

              <div className="rounded-2xl border border-[#D4EBE7] bg-[#ECF7F5] p-6 sm:p-8 space-y-5">
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#008573]" aria-hidden="true" />
                  <div className="space-y-2">
                    <h2 className="text-lg font-bold text-[#19283B]">
                      {activeT.workspace.unavailableConversion.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#4B5964]">
                      {activeT.workspace.unavailableConversion.body}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#D4EBE7] bg-white p-4">
                    <h3 className="text-sm font-bold text-[#19283B]">
                      {activeT.workspace.unavailableConversion.limitationTitle}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4B5964]">
                      {activeT.workspace.unavailableConversion.limitationBody}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#D4EBE7] bg-white p-4">
                    <h3 className="text-sm font-bold text-[#19283B]">
                      {activeT.workspace.unavailableConversion.alternativeTitle}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4B5964]">
                      {activeT.workspace.unavailableConversion.alternativeBody}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {!isOnline && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-start gap-2.5 rounded-xl border border-[#D4EBE7] bg-[#ECF7F5] p-4 text-xs font-medium text-[#19283B] sm:text-sm"
                >
                  <WifiOff className="mt-0.5 h-4 w-4 shrink-0 text-[#008573]" aria-hidden="true" />
                  <span>{activeT.pwa.offlineLocalReadyNotice}</span>
                </div>
              )}

              {errorMessage && (
                <div
                  role="alert"
                  aria-live="assertive"
                  className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {result ? (
                <ProcessingResultPanel result={result} onReset={resetAllState} />
              ) : (
                <div className="space-y-6">
                  <FileDropzone
                    tool={tool}
                    documents={documents}
                    onDocumentsChange={(nextDocs) => {
                      setErrorMessage(null);
                      setDocuments(nextDocs);
                    }}
                  />

                  {isInspecting && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="flex items-center gap-3 rounded-xl border border-[#E7ECEA] bg-[#F5F7F6] p-4 text-sm text-[#19283B]"
                    >
                      <Loader2 className="h-5 w-5 animate-spin text-[#00A58F]" aria-hidden="true" />
                      <span>{activeT.workspace.loadingThumbnails}</span>
                    </div>
                  )}

                  {/* Tool-specific controls when documents are loaded */}
                  {documents.length > 0 && !isInspecting && (
                    <div className="rounded-2xl border border-[#E7ECEA] bg-white p-5 sm:p-6 space-y-6">
                      {pageCount > 0 && (
                        <p className="text-xs font-semibold text-[#4B5964] tabular-nums">
                          {pageCount} {activeT.workspace.pagesDetected}
                        </p>
                      )}

                      {/* Merge hint if fewer than 2 files */}
                      {tool.id === 'merge-pdf' && documents.length < 2 && (
                        <p className="text-sm font-medium text-[#4B5964]">
                          {activeT.workspace.needMoreFilesHint}
                        </p>
                      )}

                      {/* Split Options */}
                      {tool.id === 'split-pdf' && (
                        <div className="space-y-4">
                          <p className="text-sm font-bold text-[#19283B]">
                            {activeT.workspace.splitOptions.modeLabel}
                          </p>
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <button
                              type="button"
                              aria-pressed={splitMode === 'ranges'}
                              onClick={() => setSplitMode('ranges')}
                              className={`min-h-[48px] rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A58F] ${
                                splitMode === 'ranges'
                                  ? 'border-[#00A58F] bg-[#ECF7F5] text-[#19283B]'
                                  : 'border-[#E7ECEA] bg-white text-[#4B5964] hover:bg-[#F5F7F6]'
                              }`}
                            >
                              {activeT.workspace.splitOptions.rangesMode}
                            </button>
                            <button
                              type="button"
                              aria-pressed={splitMode === 'individual'}
                              onClick={() => setSplitMode('individual')}
                              className={`min-h-[48px] rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A58F] ${
                                splitMode === 'individual'
                                  ? 'border-[#00A58F] bg-[#ECF7F5] text-[#19283B]'
                                  : 'border-[#E7ECEA] bg-white text-[#4B5964] hover:bg-[#F5F7F6]'
                              }`}
                            >
                              {activeT.workspace.splitOptions.individualMode}
                            </button>
                          </div>

                          {splitMode === 'ranges' && (
                            <div className="space-y-1.5">
                              <label
                                htmlFor="split-range-input"
                                className="block text-sm font-medium text-[#19283B]"
                              >
                                {activeT.workspace.splitOptions.rangesLabel}
                              </label>
                              <input
                                id="split-range-input"
                                type="text"
                                value={splitRangeText}
                                onChange={(e) => setSplitRangeText(e.target.value)}
                                placeholder={activeT.workspace.splitOptions.rangesPlaceholder}
                                aria-describedby="split-range-helper"
                                className="h-12 w-full rounded-xl border border-[#E7ECEA] px-4 text-sm text-[#19283B] focus:border-[#00A58F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A58F]/30"
                              />
                              <p id="split-range-helper" className="text-xs text-[#4B5964]">
                                {activeT.workspace.splitOptions.rangesHelper}
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Rotate Options */}
                      {tool.id === 'rotate-pdf' && (
                        <div className="space-y-6">
                          <div className="space-y-3">
                            <p className="text-sm font-bold text-[#19283B]">
                              {activeT.workspace.rotateOptions.angleLabel}
                            </p>
                            <div className="grid grid-cols-3 gap-2.5">
                              {(
                                [
                                  {
                                    deg: 90 as RotationAngle,
                                    label: activeT.workspace.rotateOptions.deg90,
                                  },
                                  {
                                    deg: 180 as RotationAngle,
                                    label: activeT.workspace.rotateOptions.deg180,
                                  },
                                  {
                                    deg: 270 as RotationAngle,
                                    label: activeT.workspace.rotateOptions.deg270,
                                  },
                                ] as const
                              ).map((opt) => (
                                <button
                                  key={opt.deg}
                                  type="button"
                                  aria-pressed={rotationAngle === opt.deg}
                                  onClick={() => setRotationAngle(opt.deg)}
                                  className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A58F] ${
                                    rotationAngle === opt.deg
                                      ? 'border-[#00A58F] bg-[#ECF7F5] text-[#19283B]'
                                      : 'border-[#E7ECEA] bg-white text-[#4B5964] hover:bg-[#F5F7F6]'
                                  }`}
                                >
                                  {opt.label}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-3">
                            <p className="text-sm font-bold text-[#19283B]">
                              {activeT.workspace.rotateOptions.applyToLabel}
                            </p>
                            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                              <button
                                type="button"
                                aria-pressed={rotateTarget === 'all'}
                                onClick={() => {
                                  setRotateTarget('all');
                                  setSelectedPages(thumbnails.map((tb) => tb.pageNumber));
                                }}
                                className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A58F] ${
                                  rotateTarget === 'all'
                                    ? 'border-[#00A58F] bg-[#ECF7F5] text-[#19283B]'
                                    : 'border-[#E7ECEA] bg-white text-[#4B5964] hover:bg-[#F5F7F6]'
                                }`}
                              >
                                {activeT.workspace.rotateOptions.allPages}
                              </button>
                              <button
                                type="button"
                                aria-pressed={rotateTarget === 'selected'}
                                onClick={() => setRotateTarget('selected')}
                                className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A58F] ${
                                  rotateTarget === 'selected'
                                    ? 'border-[#00A58F] bg-[#ECF7F5] text-[#19283B]'
                                    : 'border-[#E7ECEA] bg-white text-[#4B5964] hover:bg-[#F5F7F6]'
                                }`}
                              >
                                {activeT.workspace.rotateOptions.selectedPagesOnly}
                              </button>
                            </div>
                          </div>

                          {thumbnails.length > 0 && (
                            <PageThumbnailGrid
                              mode="select"
                              thumbnails={thumbnails}
                              selectedPages={
                                rotateTarget === 'all'
                                  ? thumbnails.map((tb) => tb.pageNumber)
                                  : selectedPages
                              }
                              previewExtraRotation={rotationAngle}
                              onTogglePage={(pageNum) => {
                                setRotateTarget('selected');
                                setSelectedPages((prev) =>
                                  prev.includes(pageNum)
                                    ? prev.filter((p) => p !== pageNum)
                                    : [...prev, pageNum].sort((a, b) => a - b)
                                );
                              }}
                              onSelectAll={() =>
                                setSelectedPages(thumbnails.map((tb) => tb.pageNumber))
                              }
                              onDeselectAll={() => {
                                setRotateTarget('selected');
                                setSelectedPages([]);
                              }}
                            />
                          )}
                        </div>
                      )}

                      {/* Organize & Remove Pages */}
                      {(tool.id === 'organize-pdf' || tool.id === 'remove-pages') &&
                        editablePages.length > 0 && (
                          <div className="space-y-4">
                            <p className="text-sm text-[#4B5964]">
                              {tool.id === 'remove-pages'
                                ? activeT.workspace.organizeOptions.removeHint
                                : activeT.workspace.organizeOptions.instructions}
                            </p>
                            <PageThumbnailGrid
                              mode={tool.id === 'remove-pages' ? 'remove' : 'organize'}
                              items={editablePages}
                              onMoveItem={(index, direction) => {
                                const nextIdx = index + direction;
                                if (nextIdx < 0 || nextIdx >= editablePages.length) return;
                                setEditablePages((prev) => {
                                  const copy = [...prev];
                                  const [moved] = copy.splice(index, 1);
                                  copy.splice(nextIdx, 0, moved);
                                  return copy;
                                });
                              }}
                              onRotateItem={(index) => {
                                setEditablePages((prev) =>
                                  prev.map((item, idx) =>
                                    idx === index
                                      ? {
                                          ...item,
                                          extraRotation: ((item.extraRotation + 90) % 360) as
                                            | 0
                                            | 90
                                            | 180
                                            | 270,
                                        }
                                      : item
                                  )
                                );
                              }}
                              onRemoveItem={(index) => {
                                setEditablePages((prev) => prev.filter((_, idx) => idx !== index));
                              }}
                              onRestoreAll={() => {
                                setEditablePages(
                                  thumbnails.map((thumb) => ({
                                    id: `page-${thumb.pageNumber}`,
                                    pageNumber: thumb.pageNumber,
                                    dataUrl: thumb.dataUrl,
                                    extraRotation: 0,
                                  }))
                                );
                              }}
                            />
                          </div>
                        )}

                      {/* JPG to PDF Layout */}
                      {tool.id === 'jpg-to-pdf' && (
                        <div className="space-y-3">
                          <p className="text-sm font-bold text-[#19283B]">
                            {activeT.workspace.jpgToPdfOptions.layoutLabel}
                          </p>
                          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                            {(
                              [
                                {
                                  key: 'auto' as ImagePageLayout,
                                  label: activeT.workspace.jpgToPdfOptions.auto,
                                },
                                {
                                  key: 'a4-portrait' as ImagePageLayout,
                                  label: activeT.workspace.jpgToPdfOptions.a4Portrait,
                                },
                                {
                                  key: 'a4-landscape' as ImagePageLayout,
                                  label: activeT.workspace.jpgToPdfOptions.a4Landscape,
                                },
                              ] as const
                            ).map((opt) => (
                              <button
                                key={opt.key}
                                type="button"
                                aria-pressed={jpgToPdfLayout === opt.key}
                                onClick={() => setJpgToPdfLayout(opt.key)}
                                className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A58F] ${
                                  jpgToPdfLayout === opt.key
                                    ? 'border-[#00A58F] bg-[#ECF7F5] text-[#19283B]'
                                    : 'border-[#E7ECEA] bg-white text-[#4B5964] hover:bg-[#F5F7F6]'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* PDF to JPG Options + Thumbnail Selection */}
                      {tool.id === 'pdf-to-jpg' && (
                        <div className="space-y-6">
                          <div className="space-y-3">
                            <p className="text-sm font-bold text-[#19283B]">
                              {activeT.workspace.pdfToJpgOptions.qualityLabel}
                            </p>
                            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                              <button
                                type="button"
                                aria-pressed={pdfToJpgQuality === 'standard'}
                                onClick={() => setPdfToJpgQuality('standard')}
                                className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A58F] ${
                                  pdfToJpgQuality === 'standard'
                                    ? 'border-[#00A58F] bg-[#ECF7F5] text-[#19283B]'
                                    : 'border-[#E7ECEA] bg-white text-[#4B5964] hover:bg-[#F5F7F6]'
                                }`}
                              >
                                {activeT.workspace.pdfToJpgOptions.standard}
                              </button>
                              <button
                                type="button"
                                aria-pressed={pdfToJpgQuality === 'high'}
                                onClick={() => setPdfToJpgQuality('high')}
                                className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A58F] ${
                                  pdfToJpgQuality === 'high'
                                    ? 'border-[#00A58F] bg-[#ECF7F5] text-[#19283B]'
                                    : 'border-[#E7ECEA] bg-white text-[#4B5964] hover:bg-[#F5F7F6]'
                                }`}
                              >
                                {activeT.workspace.pdfToJpgOptions.high}
                              </button>
                            </div>
                          </div>

                          {thumbnails.length > 0 && (
                            <PageThumbnailGrid
                              mode="select"
                              thumbnails={thumbnails}
                              selectedPages={selectedPages}
                              onTogglePage={(pageNum) => {
                                setSelectedPages((prev) =>
                                  prev.includes(pageNum)
                                    ? prev.filter((p) => p !== pageNum)
                                    : [...prev, pageNum].sort((a, b) => a - b)
                                );
                              }}
                              onSelectAll={() =>
                                setSelectedPages(thumbnails.map((tb) => tb.pageNumber))
                              }
                              onDeselectAll={() => setSelectedPages([])}
                            />
                          )}
                        </div>
                      )}

                      {/* Compress PDF Options */}
                      {tool.id === 'compress-pdf' && (
                        <div className="space-y-4">
                          <p className="text-sm font-bold text-[#19283B]">
                            {activeT.workspace.compressOptions.modeLabel}
                          </p>
                          <div className="grid grid-cols-1 gap-3">
                            {(
                              [
                                {
                                  mode: 'structural' as CompressionMode,
                                  title: activeT.workspace.compressOptions.structuralTitle,
                                  desc: activeT.workspace.compressOptions.structuralDesc,
                                },
                                {
                                  mode: 'balanced-raster' as CompressionMode,
                                  title: activeT.workspace.compressOptions.balancedTitle,
                                  desc: activeT.workspace.compressOptions.balancedDesc,
                                },
                                {
                                  mode: 'compact-raster' as CompressionMode,
                                  title: activeT.workspace.compressOptions.compactTitle,
                                  desc: activeT.workspace.compressOptions.compactDesc,
                                },
                              ] as const
                            ).map((opt) => (
                              <button
                                key={opt.mode}
                                type="button"
                                aria-pressed={compressMode === opt.mode}
                                onClick={() => setCompressMode(opt.mode)}
                                className={`rounded-xl border p-4 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A58F] ${
                                  compressMode === opt.mode
                                    ? 'border-[#00A58F] bg-[#ECF7F5]'
                                    : 'border-[#E7ECEA] bg-white hover:bg-[#F5F7F6]'
                                }`}
                              >
                                <p className="text-sm font-bold text-[#19283B]">{opt.title}</p>
                                <p className="mt-1 text-xs text-[#4B5964]">{opt.desc}</p>
                              </button>
                            ))}
                          </div>
                          <p className="text-xs leading-relaxed text-[#4B5964]">
                            {activeT.workspace.compressOptions.disclaimer}
                          </p>
                        </div>
                      )}

                      {/* Progress Bar */}
                      {isProcessing && (
                        <div
                          className="space-y-2"
                          role="progressbar"
                          aria-label={activeT.workspace.processingProgress}
                          aria-valuenow={progress}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <div className="flex items-center justify-between text-xs font-medium text-[#19283B]">
                            <span>{activeT.workspace.processingProgress}</span>
                            <span className="tabular-nums">{progress}%</span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-[#F5F7F6]">
                            <div
                              className="h-full rounded-full bg-[#00A58F] transition-all duration-150"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>
                      )}

                      {/* Execute Action */}
                      <button
                        type="button"
                        disabled={!canProcess}
                        onClick={handleProcess}
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#19283B] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#243750] active:scale-[0.98] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00A58F]"
                      >
                        {isProcessing ? (
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <Play className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>{localized.actionLabel}</span>
                      </button>
                    </div>
                  )}

                  {/* Local Processing Privacy Notice */}
                  <p className="flex items-center justify-center gap-2 text-center text-xs text-[#4B5964]">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#008573]" aria-hidden="true" />
                    <span>{activeT.workspace.localPrivacyNote}</span>
                  </p>
                </div>
              )}
            </div>
          )}

          <AdsterraBanner placement="tool-page" className="my-8" />

          {/* 5. Steps, 6. Benefits & Limitations, 7. FAQs, 8. Related Tools, 9. Original Editorial Content */}
          <ToolSeoContent tool={tool} />
        </div>
      </Container>
    </section>
  );
}

