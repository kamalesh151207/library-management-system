import jsPDF from 'jspdf';
import 'jspdf-autotable';

// Export PDF Inventory
export const exportInventoryPDF = (books) => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text('LibAdmin System — Inventory Report', 14, 20);
  doc.setFontSize(10);
  doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 28);

  const tableData = books.map((b) => [b.title, b.author, b.isbn, b.category, b.status || 'Available']);

  doc.autoTable({
    startY: 34,
    head: [['Title', 'Author', 'ISBN', 'Category', 'Status']],
    body: tableData,
    theme: 'grid',
    headStyles: { fillColor: [37, 99, 235] },
  });

  doc.save(`Library_Inventory_${Date.now()}.pdf`);
};

// Export CSV
export const exportToCSV = (data, filename) => {
  if (!data || !data.length) return;
  const headers = Object.keys(data[0]).join(',');
  const rows = data.map((obj) => Object.values(obj).map((v) => `"${v}"`).join(','));
  const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `${filename}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};