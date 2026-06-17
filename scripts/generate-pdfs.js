const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const docsDir = path.join(root, 'docs');

const escapePdfText = (text) => text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

const wrapLine = (line, maxLength = 88) => {
  const words = line.replace(/[`#*_>|-]/g, '').trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';

  for (const word of words) {
    if ((current + ' ' + word).trim().length > maxLength) {
      if (current) {
        lines.push(current);
      }
      current = word;
    } else {
      current = `${current} ${word}`.trim();
    }
  }

  if (current) {
    lines.push(current);
  }

  return lines.length ? lines : [''];
};

const markdownToLines = (markdown) => {
  const output = [];
  let inCode = false;

  for (const rawLine of markdown.split(/\r?\n/)) {
    if (rawLine.startsWith('```')) {
      inCode = !inCode;
      continue;
    }

    if (inCode) {
      continue;
    }

    const line = rawLine.trim();
    if (!line) {
      output.push('');
      continue;
    }

    output.push(...wrapLine(line));
  }

  return output;
};

const createPdf = (title, markdown, outputPath) => {
  const lines = markdownToLines(markdown);
  const pages = [];
  const linesPerPage = 42;

  for (let index = 0; index < lines.length; index += linesPerPage) {
    pages.push(lines.slice(index, index + linesPerPage));
  }

  const objects = [];
  const addObject = (content) => {
    objects.push(content);
    return objects.length;
  };

  const catalogId = addObject('<< /Type /Catalog /Pages 2 0 R >>');
  const pagesId = addObject('');
  const fontId = addObject('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  const pageIds = [];

  pages.forEach((pageLines, pageIndex) => {
    const text = [
      'BT',
      '/F1 18 Tf',
      '50 790 Td',
      `(${escapePdfText(pageIndex === 0 ? title : `${title} continued`)}) Tj`,
      '/F1 10 Tf',
      '0 -28 Td'
    ];

    pageLines.forEach((line) => {
      text.push(`(${escapePdfText(line)}) Tj`);
      text.push('0 -16 Td');
    });
    text.push('ET');

    const stream = text.join('\n');
    const streamId = addObject(`<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`);
    const pageId = addObject(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${fontId} 0 R >> >> /Contents ${streamId} 0 R >>`);
    pageIds.push(pageId);
  });

  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(Buffer.byteLength(pdf));
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const xrefOffset = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  fs.writeFileSync(outputPath, pdf);
};

const files = [
  { title: 'Student Management System Architecture', source: 'Architecture.md', output: 'Architecture.pdf' },
  { title: 'Student Management System Developer Guide', source: 'DeveloperGuide.md', output: 'DeveloperGuide.pdf' }
];

files.forEach((file) => {
  const markdown = fs.readFileSync(path.join(docsDir, file.source), 'utf8');
  createPdf(file.title, markdown, path.join(docsDir, file.output));
  console.log(`Generated ${file.output}`);
});
