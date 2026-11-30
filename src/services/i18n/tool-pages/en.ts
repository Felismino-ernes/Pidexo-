import type { ToolPagesLocaleBundle } from './types';

export const enToolPages: ToolPagesLocaleBundle = {
  ui: {
    breadcrumbHome: 'Home',
    breadcrumbTools: 'Tools',
    stepsTitle: 'Step-by-step instructions',
    benefitsTitle: 'Benefits',
    limitationsTitle: 'Limitations & transparency',
    faqTitle: 'Frequently asked questions',
    relatedTitle: 'Related tools',
    relatedSubtitle: 'Continue working on your document with other PIDEXO tools.',
  },
  tools: {
    'compress-pdf': {
      seoTitle: 'Compress PDF online for free | PIDEXO',
      seoDescription:
        'Reduce the file size of your PDF documents directly in your browser. Choose your optimization method and download locally with full privacy.',
      h1: 'Compress PDF online for free',
      lead: 'Reduce the size of your PDF documents easily. Pick a file, apply the available optimization mode, and download the result.',
      steps: [
        'Select your PDF from your smartphone or computer.',
        'Wait for the initial structure and page count check.',
        'Choose your preferred optimization method and start compression.',
        'Download the output file and compare original vs. final size.',
      ],
      benefits: [
        'Runs locally inside your browser without uploading files to external servers.',
        'Structural mode keeps selectable text and crisp vector graphics intact.',
        'Honest before-and-after byte comparison on every file.',
      ],
      limitations: [
        'Actual size reduction depends on internal structure and images in each PDF.',
        'Already compressed documents may not shrink further without quality trade-offs.',
        'Password-protected PDFs must be unlocked before processing.',
      ],
      editorialTitle: 'When and how to optimize PDF file size',
      editorialParagraphs: [
        'Email attachments, university portals, and online application forms often enforce strict file size caps. Compressing your PDF makes sharing contracts, portfolios, and scanned forms straightforward.',
        'PIDEXO offers both lossless structural compaction and raster image optimization so you can decide whether preserving selectable text or reducing scanned image weight matters most.',
      ],
      faqs: [
        {
          question: 'Does compression always shrink every PDF?',
          answer:
            'Not always. Text-only PDFs may already be compact. If the chosen mode does not reduce the file size, PIDEXO informs you honestly and preserves the original.',
        },
        {
          question: 'Will my text stay selectable after compressing?',
          answer:
            'Yes in structural optimization mode. In image-based raster modes, pages are converted into optimized JPEG images.',
        },
        {
          question: 'Are my documents uploaded to a server?',
          answer: 'No. Compression happens entirely in your browser memory.',
        },
      ],
    },
    'merge-pdf': {
      seoTitle: 'Merge PDF files online for free | PIDEXO',
      seoDescription:
        'Combine multiple PDF documents into one ordered file directly in your browser. Reorder easily on Android or desktop.',
      h1: 'Merge PDF files online for free',
      lead: 'Combine multiple PDF documents into a single organized file. Ideal for invoices, reports, or multi-part forms.',
      steps: [
        'Select two or more PDF files from your device.',
        'Adjust the document order using the up and down controls.',
        'Tap Merge files to combine all pages into one PDF.',
        'Download your unified PDF document.',
      ],
      benefits: [
        'Supports up to 20 PDF files in one operation.',
        'Touch-friendly reordering designed for mobile screens.',
        'Preserves original fonts, text, and images from every source PDF.',
      ],
      limitations: [
        'All selected PDFs must be unlocked (without password protection).',
        'Very large documents may require more device memory on older phones.',
      ],
      editorialTitle: 'Combine multiple PDFs cleanly',
      editorialParagraphs: [
        'Sending one cohesive PDF instead of five separate attachments makes it much easier for colleagues, clients, or reviewers to read everything in sequence.',
        'Once merged, you can open the combined file in Organize PDF to fine-tune page order or remove duplicate cover sheets.',
      ],
      faqs: [
        {
          question: 'Can I reorder files before merging?',
          answer: 'Yes. Use the move up and move down buttons on each item in the queue.',
        },
        {
          question: 'Is there a page or file limit when merging PDFs?',
          answer:
            'You can merge up to 20 PDF files per batch (up to 100 MB per file), depending on your device’s available memory.',
        },
        {
          question: 'Does merging reduce document quality?',
          answer: 'No. Pages are copied structurally without lossy recompression.',
        },
      ],
    },
    'split-pdf': {
      seoTitle: 'Split PDF pages online for free | PIDEXO',
      seoDescription:
        'Extract page ranges or split a PDF into individual pages directly in your browser with PDF or ZIP download.',
      h1: 'Split PDF pages online for free',
      lead: 'Extract only the pages you need or separate a large PDF into individual files in seconds.',
      steps: [
        'Upload the PDF document you want to split.',
        'Wait for the automatic page count check.',
        'Choose custom page ranges (e.g. 1-3, 5) or split every page individually.',
        'Download the resulting PDF or ZIP bundle.',
      ],
      benefits: [
        'Supports multiple comma-separated page ranges in a single run.',
        'Exports directly as PDF for single outputs or ZIP plus individual files for multiple.',
        'Lets you save individual extracted pages directly on mobile without unzipping.',
      ],
      limitations: [
        'Entered ranges must stay within the total page count of the document.',
        'Password-protected files must be unlocked before splitting.',
      ],
      editorialTitle: 'Extract only the pages that matter',
      editorialParagraphs: [
        'Instead of emailing an entire 80-page manual, splitting lets you share just the relevant invoice, chapter, or signed page.',
        'When exporting multiple files, PIDEXO provides both a ZIP archive and individual file download links for convenience on Android.',
      ],
      faqs: [
        {
          question: 'How do I format multiple page ranges?',
          answer: 'Separate ranges or single pages with commas, such as 1-3, 5, 8-10.',
        },
        {
          question: 'Can I split every single page into its own PDF?',
          answer: 'Yes. Choose the option to extract all pages separately to generate one PDF per page.',
        },
        {
          question: 'Is my original PDF modified?',
          answer: 'No. Your source file remains untouched on your device.',
        },
      ],
    },
    'pdf-to-word': {
      seoTitle: 'PDF to Word — Technical status | PIDEXO',
      seoDescription:
        'Learn about faithful PDF to Word (DOCX) conversion requirements and PIDEXO’s transparent engineering roadmap.',
      h1: 'PDF to Word',
      lead: 'Structured conversion between PDF and editable Word (DOCX). Review the current technical status and browser constraints.',
      steps: [
        'Review why faithful DOCX reconstruction requires a dedicated engine.',
        'Explore local PDF tools available today for extracting images or splitting pages.',
        'Follow our upcoming isolated server-assisted phase with explicit consent.',
      ],
      benefits: [
        'Complete honesty—never disguising plain text dumps as faithful Word documents.',
        'Architecture ready for secure, zero-retention processing when enabled.',
      ],
      limitations: [
        'Not available as a client-only mobile browser conversion in this release.',
        'Requires explicit user consent whenever routed through an isolated conversion engine.',
      ],
      editorialTitle: 'Why PIDEXO does not simulate PDF to Word conversion',
      editorialParagraphs: [
        'PDF files store fixed coordinates for glyphs and lines, while DOCX stores reflowable paragraphs, styles, and tables. Rebuilding complex layouts accurately requires dedicated rendering engines.',
        'Rather than delivering broken formatting, PIDEXO schedules PDF-to-Word for a dedicated zero-retention backend phase with explicit user consent.',
      ],
      faqs: [
        {
          question: 'Can I extract images from my PDF right now?',
          answer: 'Yes. Use PDF to JPG to export sharp page images directly in your browser.',
        },
        {
          question: 'Are any files uploaded when I open this page?',
          answer: 'No. Nothing is uploaded or processed in the background on this status page.',
        },
      ],
    },
    'word-to-pdf': {
      seoTitle: 'Word to PDF — Technical status | PIDEXO',
      seoDescription:
        'Transparent details on faithful DOC/DOCX to PDF conversion and upcoming dedicated engine support in PIDEXO.',
      h1: 'Word to PDF',
      lead: 'Faithful conversion from DOC and DOCX into PDF preserving fonts, margins, and pagination.',
      steps: [
        'Review browser rendering constraints for Office formats.',
        'Use Compress, Merge, or Organize PDF for files already exported as PDF.',
        'Follow our upcoming dedicated engine integration.',
      ],
      benefits: [
        'Commitment to accurate pagination and font fidelity before activation.',
        'No misleading simulations or hidden background uploads.',
      ],
      limitations: [
        'Full Office layout engines exceed practical mobile browser download budgets.',
        'Planned for an isolated zero-retention backend phase with transparent user notice.',
      ],
      editorialTitle: 'Preserving layout fidelity from Word to PDF',
      editorialParagraphs: [
        'Minor font metric differences can shift tables, headers, and signature blocks when a DOCX file is rendered outside a full layout engine.',
        'To guarantee consistent results across both desktop and Android, PIDEXO reserves Word-to-PDF for a dedicated engine rather than shipping an approximate browser workaround.',
      ],
      faqs: [
        {
          question: 'Can I process PDFs exported from Word today?',
          answer: 'Yes. Once saved as PDF in your editor, all compression, merging, splitting, and rotation tools work immediately.',
        },
        {
          question: 'Are there any hidden fees for local PIDEXO tools?',
          answer: 'No. Every local PDF tool on PIDEXO is free and transparent.',
        },
      ],
    },
    'jpg-to-pdf': {
      seoTitle: 'JPG to PDF online for free | PIDEXO',
      seoDescription:
        'Convert JPG, PNG, and WebP photos into a clean ordered PDF document in your browser with no watermarks.',
      h1: 'JPG to PDF online for free',
      lead: 'Combine JPG, PNG, or WebP images into a single PDF ready to share or print, in the exact order you choose.',
      steps: [
        'Select one or more JPG, PNG, or WebP images from your device.',
        'Reorder the images in the list using the position controls.',
        'Pick your preferred page layout (Original size or A4).',
        'Click Create PDF and download your file.',
      ],
      benefits: [
        'Supports JPG, PNG, and WebP formats directly from Android cameras.',
        'No watermarks and no server uploads of personal photos.',
        'Flexible original-size or A4 portrait/landscape layouts.',
      ],
      limitations: [
        'Up to 30 images per PDF, max 50 MB per image.',
        'High-resolution camera photos can increase output size (you can compress the PDF afterwards).',
      ],
      editorialTitle: 'Turn mobile photos into clean PDF documents',
      editorialParagraphs: [
        'Converting receipts, notes, or ID scans into one PDF keeps everything organized in a single attachment instead of sending dozens of loose image files.',
        'If high-resolution phone photos create a large PDF, run the output through Compress PDF afterwards.',
      ],
      faqs: [
        {
          question: 'Can I mix PNG, WebP, and JPG images in one PDF?',
          answer: 'Yes. JPG, PNG, and WebP images can all be combined inside the same PDF.',
        },
        {
          question: 'Which page format should I choose?',
          answer:
            'Choose Original size for edge-to-edge screen viewing, or A4 Portrait/Landscape when preparing the file for standard printing.',
        },
        {
          question: 'Can I reorder photos before generating the PDF?',
          answer: 'Yes. Use the reorder controls next to each image before clicking Create PDF.',
        },
      ],
    },
    'pdf-to-jpg': {
      seoTitle: 'PDF to JPG online for free | PIDEXO',
      seoDescription:
        'Render PDF pages into crisp JPG images directly in your browser. Select specific pages and export JPG or ZIP.',
      h1: 'PDF to JPG online for free',
      lead: 'Convert selected pages or an entire PDF into sharp JPG images ready for slides, messaging, or archiving.',
      steps: [
        'Choose your PDF file from your phone or computer.',
        'Wait for page thumbnails to render for preview.',
        'Select the pages you want and pick export quality.',
        'Click Convert to JPG and download your images.',
      ],
      benefits: [
        'Page-level selection lets you export only what you need.',
        'Standard (lighter file) and High-resolution quality presets.',
        'Direct JPG download for 1 page, or ZIP + individual downloads for multiple pages.',
      ],
      limitations: [
        'Multi-page PDFs rendered in high resolution use more mobile memory.',
        'Exported images no longer contain selectable or searchable text.',
      ],
      editorialTitle: 'Export sharp images from any PDF page',
      editorialParagraphs: [
        'Converting PDF pages to JPG is ideal for embedding charts in presentations, saving a certificate preview, or sharing a single page in messaging apps.',
        'If you ever need the reverse workflow to bundle images back into a document, try JPG to PDF.',
      ],
      faqs: [
        {
          question: 'Can I convert just one page to JPG?',
          answer: 'Yes. Clear selection, pick one page, and download the single JPG directly.',
        },
        {
          question: 'What is the difference between Standard and High resolution?',
          answer:
            'Standard generates smaller, faster image files; High resolution renders at a higher scale for crisp small text and diagrams.',
        },
      ],
    },
    'rotate-pdf': {
      seoTitle: 'Rotate PDF pages online for free | PIDEXO',
      seoDescription:
        'Fix sideways or upside-down PDF pages by 90°, 180°, or 270° directly in your browser without losing quality.',
      h1: 'Rotate PDF pages online for free',
      lead: 'Fix page orientation across an entire PDF or selected pages while preserving original text and vector quality.',
      steps: [
        'Select your PDF file.',
        'Choose the rotation angle (90° right, 180°, or 90° left).',
        'Apply to all pages or select specific pages from thumbnails.',
        'Click Rotate PDF and download your corrected document.',
      ],
      benefits: [
        'Live visual rotation preview on page thumbnails.',
        'Allows rotating individual pages without affecting the rest of the file.',
        'Lossless rotation that preserves original text and vector sharpness.',
      ],
      limitations: [
        'Encrypted PDFs must be unlocked before rotating.',
        'Very large files with hundreds of pages may take longer to render thumbnails on mobile.',
      ],
      editorialTitle: 'Fix scanned documents with wrong orientation',
      editorialParagraphs: [
        'Office scanners and phone cameras frequently mix landscape and portrait pages in the same report. Rotating just the affected pages restores natural reading flow.',
        'Rotation updates the internal PDF page orientation metadata cleanly without recompressing images or turning text into pixels.',
      ],
      faqs: [
        {
          question: 'Can I rotate only a specific page, such as page 3?',
          answer:
            'Yes. Switch to Selected pages only, tap the pages you want to adjust, and apply the rotation angle.',
        },
        {
          question: 'Is the rotation permanently saved?',
          answer: 'Yes. The downloaded PDF stores the updated page orientation for any PDF viewer.',
        },
      ],
    },
    'organize-pdf': {
      seoTitle: 'Organize PDF pages online for free | PIDEXO',
      seoDescription:
        'Reorder, rotate, and remove PDF pages visually using page thumbnails directly inside your browser.',
      h1: 'Organize PDF pages online for free',
      lead: 'Rearrange page order, rotate individual sheets, or remove unwanted pages in one clean visual workspace.',
      steps: [
        'Upload your PDF document.',
        'Inspect numbered page thumbnails across the grid.',
        'Move pages earlier or later, rotate 90°, or delete pages.',
        'Export and download your organized PDF.',
      ],
      benefits: [
        'Reorder, rotate, and remove pages in one unified local session.',
        'One-tap restore button if you want to reset changes before exporting.',
        '100% browser-based processing with full document privacy.',
      ],
      limitations: [
        'At least one page must remain in the final PDF.',
        'Documents with hundreds of pages may take a few seconds to generate thumbnails on mobile.',
      ],
      editorialTitle: 'Clean up multi-page documents before sharing',
      editorialParagraphs: [
        'Whether fixing out-of-order scans or tidying a merged report, Organize PDF lets you review every page visually and export a cohesive final file.',
        'All layout edits are written into a clean PDF export without degrading original text or embedded graphics.',
      ],
      faqs: [
        {
          question: 'Can I restore deleted pages before downloading?',
          answer: 'Yes. Tap Restore all pages at any time before exporting to reset the original order.',
        },
        {
          question: 'Can I merge several PDFs and then organize their pages?',
          answer: 'Yes. Combine your files in Merge PDF first, then open the output in Organize PDF.',
        },
      ],
    },
    'remove-pages': {
      seoTitle: 'Remove PDF pages online for free | PIDEXO',
      seoDescription:
        'Delete blank or unwanted pages from any PDF document quickly and privately inside your browser.',
      h1: 'Remove PDF pages online for free',
      lead: 'Delete blank sheets, duplicate covers, or unwanted sections from your PDF in seconds.',
      steps: [
        'Select your PDF file from your phone or computer.',
        'Review the rendered page thumbnails.',
        'Tap Remove page on any sheet you want to exclude.',
        'Export and download your updated PDF.',
      ],
      benefits: [
        'Fast visual deletion with zero loss of quality on remaining pages.',
        'Ability to restore removed pages before creating the final file.',
        'Original file on your device remains completely untouched.',
      ],
      limitations: [
        'Cannot export an empty PDF (at least 1 page must remain).',
        'Password-protected documents must be unlocked beforehand.',
      ],
      editorialTitle: 'Remove blank scans and unnecessary pages',
      editorialParagraphs: [
        'Duplex scanners often insert blank pages between double-sided sheets, bloating file size and interrupting reading flow. Deleting them cleans up the file immediately.',
        'If you prefer to split ranges into multiple separate PDF files instead, try the Split PDF tool.',
      ],
      faqs: [
        {
          question: 'Does removing pages alter my original PDF file?',
          answer: 'No. PIDEXO creates a brand-new downloadable PDF and leaves your original file intact.',
        },
        {
          question: 'Can I remove multiple pages at once?',
          answer: 'Yes. Remove all unwanted pages from the preview grid, then export once.',
        },
      ],
    },
  },
};
