import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

/**
 * Helper ekspor & impor data (Excel / PDF).
 * columns: [{ key, label }]  — key = properti pada baris data.
 */

/** Ekspor daftar objek ke berkas Excel (.xlsx). */
export function exportToExcel(rows, columns, filename = 'data') {
  const header = columns.map((c) => c.label);
  const body = rows.map((r) => columns.map((c) => r[c.key] ?? ''));
  const sheet = XLSX.utils.aoa_to_sheet([header, ...body]);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, sheet, 'Data');
  XLSX.writeFile(wb, `${filename}.xlsx`);
}

/** Ekspor daftar objek ke berkas PDF (tabel). */
export function exportToPDF(rows, columns, filename = 'data', title = 'Laporan Data') {
  const doc = new jsPDF({ orientation: columns.length > 6 ? 'landscape' : 'portrait' });
  doc.setFontSize(14);
  doc.text(title, 14, 16);
  doc.setFontSize(9);
  doc.setTextColor(120);
  doc.text(`Diekspor: ${new Date().toLocaleString('id-ID')}`, 14, 22);

  autoTable(doc, {
    startY: 27,
    head: [columns.map((c) => c.label)],
    body: rows.map((r) => columns.map((c) => String(r[c.key] ?? ''))),
    styles: { fontSize: 8, cellPadding: 2 },
    headStyles: { fillColor: [79, 110, 247], textColor: 255 },
    alternateRowStyles: { fillColor: [244, 246, 251] },
    margin: { left: 14, right: 14 },
  });

  doc.save(`${filename}.pdf`);
}

/**
 * Baca berkas spreadsheet (.xlsx/.xls/.csv) menjadi array objek.
 * Baris pertama dianggap header.
 * @returns {Promise<Object[]>}
 */
export function parseSpreadsheet(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const wb = XLSX.read(e.target.result, { type: 'array' });
        const sheet = wb.Sheets[wb.SheetNames[0]];
        resolve(XLSX.utils.sheet_to_json(sheet, { defval: '' }));
      } catch (err) {
        reject(new Error('Gagal membaca berkas: ' + err.message));
      }
    };
    reader.onerror = () => reject(new Error('Gagal membaca berkas.'));
    reader.readAsArrayBuffer(file);
  });
}
