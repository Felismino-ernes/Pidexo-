import type { GuidesLocaleBundle } from '../../types/guide.types';

export const enGuides: GuidesLocaleBundle = {
  'how-to-compress-pdf': {
    id: 'how-to-compress-pdf',
    slug: 'how-to-compress-a-pdf',
    seoTitle: 'How to compress a PDF step by step | PIDEXO',
    seoDescription:
      'Learn how to compress a PDF file online for free on Android or desktop without uploading private documents to external servers.',
    title: 'How to compress a PDF safely and easily',
    excerpt:
      'Understand when to pick structural compaction or image optimization so your documents meet strict email and portal size limits.',
    readingTimeMinutes: 4,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['compress-pdf', 'split-pdf', 'remove-pages'],
    sections: [
      {
        heading: 'Why do some PDFs become so large?',
        paragraphs: [
          'Plain text rarely makes a PDF heavy. Most oversized PDF files contain uncompressed phone camera photos, high-DPI scans, or redundant object streams left behind by repeated exports.',
          'Knowing what sits inside your PDF helps you pick the right optimization method: word-processor exports benefit from structural compaction, whereas scanned documents shrink most with image optimization.',
        ],
      },
      {
        heading: 'Step-by-step browser compression',
        paragraphs: ['With PIDEXO, everything runs in browser memory—no installation or cloud upload required:'],
        bullets: [
          'Open Compress PDF on your smartphone or desktop browser.',
          'Select your PDF and wait for the quick page count check.',
          'Pick structural mode (keeps selectable text crisp) or balanced/maximum image optimization.',
          'Review the before-and-after file size comparison and download your optimized PDF.',
        ],
      },
      {
        heading: 'What if the file size does not drop further?',
        paragraphs: [
          'If your PDF is already tightly compressed or consists solely of a couple of text pages, recompressing may yield no further savings. PIDEXO detects this transparently and preserves your original file rather than inflating it.',
        ],
      },
    ],
    keyTakeaway:
      'Start with structural mode to keep selectable text razor-sharp, and reserve image-based compression for heavy scanned PDFs.',
  },
  'how-to-merge-two-pdfs': {
    id: 'how-to-merge-two-pdfs',
    slug: 'how-to-merge-two-pdfs',
    seoTitle: 'How to merge two PDFs into one file | PIDEXO',
    seoDescription:
      'Combine two or more PDF files in exact page order directly inside your browser—ideal for applications, invoices, and reports.',
    title: 'How to merge two PDFs into a single organized file',
    excerpt:
      'Stop sending scattered email attachments. Learn how to join two or more PDFs cleanly in the right order on mobile or desktop.',
    readingTimeMinutes: 3,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['merge-pdf', 'organize-pdf', 'compress-pdf'],
    sections: [
      {
        heading: 'Why combining PDFs matters',
        paragraphs: [
          'Sending a resume together with a cover letter or submitting monthly receipts for reimbursement is far clearer when everything lives inside one cohesive file.',
          'Merging ensures the recipient reads pages in sequence without misplacing individual attachments.',
        ],
      },
      {
        heading: 'Merging two PDFs in four steps',
        paragraphs: ['You can combine files directly on Android or desktop in under a minute:'],
        bullets: [
          'Open Merge PDF and pick two or more PDF files (up to 20 at once).',
          'Use the up and down controls to set which document comes first.',
          'Tap Merge files to combine all pages structurally without losing sharpness.',
          'Download the finished unified PDF.',
        ],
      },
      {
        heading: 'Quick cleanup tip afterwards',
        paragraphs: [
          'If you notice an extra cover sheet or blank page after merging, open the combined PDF in Organize PDF or Remove pages to tidy it up.',
        ],
      },
    ],
    keyTakeaway:
      'Double-check document order before merging and use Organize PDF if you need fine-grained page tweaks afterwards.',
  },
  'how-to-split-pdf': {
    id: 'how-to-split-pdf',
    slug: 'how-to-split-a-pdf',
    seoTitle: 'How to split a PDF and extract pages | PIDEXO',
    seoDescription:
      'Extract exact page ranges or split every page of a large PDF into separate files right in your browser with PDF or ZIP download.',
    title: 'How to split a PDF and keep only the pages you need',
    excerpt:
      'Need only the signed page of a long contract or one chapter of a handbook? Split ranges or individual pages in seconds.',
    readingTimeMinutes: 3,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['split-pdf', 'remove-pages', 'merge-pdf'],
    sections: [
      {
        heading: 'Page ranges vs. splitting every page',
        paragraphs: [
          'Most splitting tasks fall into two buckets: extracting a continuous section (such as pages 4 to 8 of a report) or separating every single page into its own standalone PDF for archiving.',
        ],
      },
      {
        heading: 'Formatting custom page ranges cleanly',
        paragraphs: ['In PIDEXO Split PDF, separate multiple ranges with commas in one run:'],
        bullets: [
          'Type "1-3" to export a single PDF containing pages 1, 2, and 3.',
          'Type "1-3, 5, 8-10" to create three separate PDF outputs at once.',
          'Pick the individual pages mode to generate one PDF file per page.',
          'On Android, you can save each generated PDF individually without manually extracting a ZIP archive.',
        ],
      },
    ],
    keyTakeaway:
      'Use comma-separated ranges to pull out specific sections, or split every page individually for easy receipt archiving.',
  },
  'how-to-convert-image-to-pdf': {
    id: 'how-to-convert-image-to-pdf',
    slug: 'how-to-convert-an-image-to-pdf',
    seoTitle: 'How to convert an image to PDF on mobile | PIDEXO',
    seoDescription:
      'Turn JPG, PNG, or WebP photos into a clean multi-page PDF directly in your browser with Original size or A4 layout options.',
    title: 'How to convert an image into a clean PDF document',
    excerpt:
      'Turn phone photos of receipts, handwritten notes, or IDs into a single organized PDF accepted by any portal.',
    readingTimeMinutes: 4,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['jpg-to-pdf', 'compress-pdf', 'pdf-to-jpg'],
    sections: [
      {
        heading: 'Why portals prefer PDF over loose JPG files',
        paragraphs: [
          'Government portals, HR forms, and accounting systems frequently reject raw image uploads or limit you to one attachment field. Converting images to PDF bundles every sheet in order at predictable print dimensions.',
        ],
      },
      {
        heading: 'Choosing between Original size and A4',
        paragraphs: ['When using PIDEXO JPG to PDF, match the page layout to how the file will be used:'],
        bullets: [
          'Original size: best for screen reading with zero added white margins.',
          'A4 Portrait or Landscape: ideal when the PDF will be printed or filed with standard paperwork.',
          'Accepts JPG, PNG, and WebP images directly from Android with no watermarks.',
        ],
      },
      {
        heading: 'Managing file size from phone cameras',
        paragraphs: [
          'Modern smartphone cameras produce large multi-megabyte photos. If several photos make your new PDF too heavy for email, run the result through Compress PDF right away.',
        ],
      },
    ],
    keyTakeaway:
      'Choose A4 layout for printing and follow up with Compress PDF whenever high-resolution phone photos create a heavy output.',
  },
  'how-to-organize-pdf-pages': {
    id: 'how-to-organize-pdf-pages',
    slug: 'how-to-organize-pdf-pages',
    seoTitle: 'How to organize PDF pages visually | PIDEXO',
    seoDescription:
      'Learn how to reorder, rotate, and delete individual PDF pages using visual thumbnails right inside your browser.',
    title: 'How to organize PDF pages quickly and visually',
    excerpt:
      'Fix out-of-order scans, sideways sheets, and blank trailing pages in a single browser session before sending your document.',
    readingTimeMinutes: 3,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['organize-pdf', 'rotate-pdf', 'remove-pages'],
    sections: [
      {
        heading: 'Fix ordering, rotation, and blanks together',
        paragraphs: [
          'Scanned packets frequently arrive with upside-down sheets, blank backsides, and shuffled page numbers. Fixing everything in one visual grid saves time and avoids multiple re-exports.',
        ],
      },
      {
        heading: 'Recommended workflow in Organize PDF',
        paragraphs: ['Follow this straightforward order when tidying any PDF:'],
        bullets: [
          'Open Organize PDF and wait for numbered page thumbnails to appear.',
          'Delete blank or duplicate pages first so the grid stays focused.',
          'Rotate sideways pages in 90° steps until every page reads upright.',
          'Shift pages into their final sequence and tap Save organized PDF.',
        ],
      },
    ],
    keyTakeaway:
      'Remove unwanted pages first, fix orientation second, and adjust final page sequence right before exporting.',
  },
  'reduce-pdf-size-without-losing-quality': {
    id: 'reduce-pdf-size-without-losing-quality',
    slug: 'reduce-pdf-size-without-losing-quality',
    seoTitle: 'Reduce PDF size without losing quality | PIDEXO',
    seoDescription:
      'Understand structural compression vs. image downsampling to shrink PDF files while keeping text and diagrams legible.',
    title: 'How to reduce PDF size without losing too much quality',
    excerpt:
      'Not all PDF compression works the same way. Learn what preserves crisp text and how to avoid blurry exports.',
    readingTimeMinutes: 5,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['compress-pdf', 'split-pdf', 'organize-pdf'],
    sections: [
      {
        heading: 'Structural compaction vs. raster optimization',
        paragraphs: [
          'Structural compaction cleans up internal PDF object streams without resampling images or turning vector fonts into pixels—resulting in zero visual quality loss even when zoomed in.',
          'Image-based optimization renders pages as optimized JPEGs to cut megabytes drastically on scanned PDFs. Overdoing it on fine print can soften edges, so always pick the lightest level that meets your upload limit.',
        ],
      },
      {
        heading: 'Best strategy for sharp, lightweight PDFs',
        paragraphs: ['Try these practical steps in order before settling on aggressive compression:'],
        bullets: [
          'Test structural optimization first in Compress PDF.',
          'Delete unneeded appendix or blank pages with Remove pages—fewer pages mean smaller files with zero quality loss.',
          'For heavy scanned files, try balanced image optimization before maximum reduction and verify small text legibility.',
        ],
      },
    ],
    keyTakeaway:
      'Deleting unneeded pages and applying structural compaction preserves 100% original sharpness; use image downsampling only for heavy scans.',
  },
  'choose-right-document-format': {
    id: 'choose-right-document-format',
    slug: 'how-to-choose-right-document-format',
    seoTitle: 'How to choose the right document format | PIDEXO',
    seoDescription:
      'PDF, DOCX, JPG, or PNG? A practical guide to choosing the right document format for editing, sharing, archiving, or printing.',
    title: 'How to choose the right format for your documents',
    excerpt:
      'Know when to send a PDF, when to share an editable Word file, and when exporting pages as JPG or PNG makes more sense.',
    readingTimeMinutes: 4,
    publishedAt: '2026-11-30',
    updatedAt: '2026-11-30',
    relatedToolIds: ['jpg-to-pdf', 'pdf-to-jpg', 'merge-pdf'],
    sections: [
      {
        heading: 'When PDF is the right choice',
        paragraphs: [
          'PDF locks typography, margins, and pagination so your file looks identical on Android, Windows, macOS, and printers. Use PDF for final resumes, invoices, contracts, and official submissions.',
        ],
      },
      {
        heading: 'When Word (DOCX) or images (JPG/PNG) fit better',
        paragraphs: ['Match the file format to what the recipient actually needs to do:'],
        bullets: [
          'DOCX (Word): choose when collaborators need to rewrite paragraphs, track changes, or edit tables.',
          'JPG: ideal for camera photos, quick single-page previews in chat apps, or slide inserts.',
          'PNG: best for crisp UI screenshots, diagrams, and logos without JPEG compression artifacts.',
        ],
      },
      {
        heading: 'Switching cleanly between formats',
        paragraphs: [
          'Bundle loose document photos into a single file using JPG to PDF, or pull a clean chart page out of a report using PDF to JPG.',
        ],
      },
    ],
    keyTakeaway:
      'Use PDF for finalized sharing and archiving, DOCX for active editing, and JPG/PNG for standalone visual snippets.',
  },
};
