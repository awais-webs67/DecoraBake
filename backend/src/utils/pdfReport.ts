import PDFDocument from 'pdfkit';
import { Writable } from 'stream';

interface ReportData {
  title: string;
  subtitle?: string;
  dateRange?: string;
  headers: string[];
  rows: string[][];
  summary?: {
    label: string;
    value: string;
  }[];
}

export const generatePDFReport = (data: ReportData): Promise<Buffer> => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 50 });
    const buffers: Buffer[] = [];

    doc.on('data', buffers.push.bind(buffers));
    doc.on('end', () => {
      const pdfBuffer = Buffer.concat(buffers);
      resolve(pdfBuffer);
    });
    doc.on('error', reject);

    // Header
    doc.fontSize(20).text(data.title, { align: 'center' });
    if (data.subtitle) {
      doc.fontSize(12).text(data.subtitle, { align: 'center' });
    }
    if (data.dateRange) {
      doc.fontSize(10).text(data.dateRange, { align: 'center' });
    }
    doc.moveDown(2);

    // Table
    const tableTop = doc.y;
    const columnWidth = (doc.page.width - 100) / data.headers.length;

    // Headers
    doc.fontSize(10).fillColor('#000');
    data.headers.forEach((header, i) => {
      doc.text(header, 50 + i * columnWidth, tableTop, {
        width: columnWidth,
        align: 'left'
      });
    });

    doc.moveDown(0.5);
    doc.moveTo(50, doc.y).lineTo(doc.page.width - 50, doc.y).stroke();
    doc.moveDown(0.5);

    // Rows
    data.rows.forEach(row => {
      const rowY = doc.y;
      row.forEach((cell, i) => {
        doc.fontSize(9).text(cell, 50 + i * columnWidth, rowY, {
          width: columnWidth,
          align: 'left'
        });
      });
      doc.moveDown(0.8);
    });

    // Summary
    if (data.summary && data.summary.length > 0) {
      doc.moveDown(2);
      doc.fontSize(12).text('Summary', { underline: true });
      doc.moveDown(0.5);
      data.summary.forEach(item => {
        doc.fontSize(10).text(`${item.label}: ${item.value}`);
      });
    }

    doc.end();
  });
};
