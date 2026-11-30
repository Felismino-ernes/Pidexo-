import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  FileCheck2,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  formatFileSize,
  validateFileSignature,
  validateIncomingFiles,
} from '../../services/document/document.service';
import type { FileValidationError, QueuedDocument } from '../../types/document.types';
import type { ToolDefinition } from '../../types/tool.types';

interface FileDropzoneProps {
  tool: ToolDefinition;
  documents: QueuedDocument[];
  onDocumentsChange: (documents: QueuedDocument[]) => void;
}

export const FileDropzone: React.FC<FileDropzoneProps> = ({
  tool,
  documents,
  onDocumentsChange,
}) => {
  const { t } = useLanguage();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState<FileValidationError[]>([]);

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const existingCount = tool.multipleFiles ? documents.length : 0;
    const result = validateIncomingFiles(fileList, tool, existingCount);
    const verifiedFiles: QueuedDocument[] = [];
    const signatureErrors: FileValidationError[] = [];

    for (const item of result.validFiles) {
      const validHeader = await validateFileSignature(item.file);
      if (validHeader) {
        verifiedFiles.push(item);
      } else {
        signatureErrors.push({ fileName: item.name, reason: 'invalid-type' });
      }
    }

    setErrors([...result.errors, ...signatureErrors]);

    if (verifiedFiles.length > 0) {
      if (tool.multipleFiles) {
        onDocumentsChange([...documents, ...verifiedFiles]);
      } else {
        onDocumentsChange([verifiedFiles[0]]);
      }
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(event.target.files);
    event.target.value = '';
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    handleFiles(event.dataTransfer.files);
  };

  const handleRemove = (id: string) => {
    onDocumentsChange(documents.filter((doc) => doc.id !== id));
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= documents.length) return;
    const updated = [...documents];
    const [moved] = updated.splice(index, 1);
    updated.splice(nextIndex, 0, moved);
    onDocumentsChange(updated);
  };

  const getErrorMessage = (reason: FileValidationError['reason']): string => {
    switch (reason) {
      case 'invalid-type':
        return t.workspace.validationErrors.invalidType;
      case 'file-too-large':
        return t.workspace.validationErrors.fileTooLarge;
      case 'too-many-files':
        return t.workspace.validationErrors.tooManyFiles;
      case 'empty-file':
        return t.workspace.validationErrors.emptyFile;
    }
  };

  const acceptAttribute = [...tool.acceptedExtensions, ...tool.acceptedMimeTypes].join(',');

  return (
    <div className="space-y-5">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors duration-150 sm:py-14 ${
          isDragging
            ? 'border-[#00A58F] bg-[#ECF7F5]'
            : 'border-[#D3DCD9] bg-[#F5F7F6] hover:border-[#00A58F]/60'
        }`}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ECF7F5] text-[#00A58F]">
          <UploadCloud className="h-7 w-7" aria-hidden="true" />
        </div>

        <h2 className="mt-4 text-lg font-bold text-[#19283B]">
          {t.workspace.dropzoneTitle}
        </h2>
        <p className="mt-1.5 max-w-md text-sm text-[#4B5964]">{t.workspace.dropzoneSubtitle}</p>

        <input
          ref={inputRef}
          type="file"
          accept={acceptAttribute}
          multiple={tool.multipleFiles}
          onChange={handleInputChange}
          className="sr-only"
          aria-label={t.workspace.selectFilesButton}
        />

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-6 min-h-[48px] rounded-full bg-[#19283B] px-7 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#243750] active:scale-[0.98] cursor-pointer"
        >
          {t.workspace.selectFilesButton}
        </button>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#4B5964]">
          <span>
            {t.workspace.acceptedFormatsLabel}{' '}
            <strong className="font-medium text-[#19283B]">
              {tool.acceptedExtensions.join(', ').toUpperCase()}
            </strong>
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">
            {t.workspace.maxSizeLabel}{' '}
            <strong className="font-medium text-[#19283B]">{tool.maxFileSizeMb} MB</strong>
          </span>
        </div>
      </div>

      {errors.length > 0 && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <ul className="space-y-1.5">
            {errors.map((err, index) => (
              <li key={`${err.fileName}-${index}`} className="flex items-start gap-2">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                <span>
                  <strong className="font-medium">{err.fileName}:</strong>{' '}
                  {getErrorMessage(err.reason)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {documents.length > 0 && (
        <div className="rounded-2xl border border-[#E7ECEA] bg-white p-5">
          <div className="flex items-center justify-between gap-4 border-b border-[#E7ECEA] pb-3">
            <h3 className="text-sm font-bold text-[#19283B]">
              {t.workspace.queuedFilesTitle} ({documents.length})
            </h3>
            <button
              type="button"
              onClick={() => {
                onDocumentsChange([]);
                setErrors([]);
              }}
              className="min-h-[36px] rounded-lg px-3 text-xs font-medium text-[#4B5964] hover:bg-[#F5F7F6] hover:text-[#19283B] cursor-pointer"
            >
              {t.workspace.clearQueue}
            </button>
          </div>

          <ul className="divide-y divide-[#E7ECEA]">
            {documents.map((doc, idx) => (
              <li
                key={doc.id}
                className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECF7F5] text-[#00A58F]">
                    <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#19283B]">{doc.name}</p>
                    <p className="text-xs text-[#4B5964] tabular-nums">
                      {formatFileSize(doc.sizeBytes)}
                      <span className="mx-1.5" aria-hidden="true">
                        ·
                      </span>
                      <span>{doc.extension.replace('.', '').toUpperCase() || 'FILE'}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-1 shrink-0">
                  {tool.multipleFiles && documents.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleMove(idx, -1)}
                        disabled={idx === 0}
                        aria-label={t.workspace.moveUp}
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-[#4B5964] hover:bg-[#F5F7F6] hover:text-[#19283B] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMove(idx, 1)}
                        disabled={idx === documents.length - 1}
                        aria-label={t.workspace.moveDown}
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-[#4B5964] hover:bg-[#F5F7F6] hover:text-[#19283B] disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="h-4 w-4" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemove(doc.id)}
                    aria-label={t.workspace.removeFile}
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-[#4B5964] hover:bg-red-50 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
