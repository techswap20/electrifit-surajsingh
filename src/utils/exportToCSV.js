/**
 * Export data to CSV format and trigger download
 * @param {Array} data - Array of objects to export
 * @param {String} filename - Name of the CSV file (without extension)
 * @param {Array} columns - Column names to export (optional, exports all if not provided)
 */
export const exportToCSV = (data, filename = 'export', columns = null) => {
  if (!data || data.length === 0) {
    alert('No data to export');
    return;
  }

  // Get headers
  const headers = columns || Object.keys(data[0]);
  
  // Create CSV header row
  const csvHeader = headers.map(h => `"${h}"`).join(',') + '\n';
  
  // Create CSV data rows
  const csvRows = data.map(row => {
    return headers.map(header => {
      let value = row[header];
      
      // Handle null/undefined
      if (value === null || value === undefined) {
        return '""';
      }
      
      // Handle objects/arrays
      if (typeof value === 'object') {
        value = JSON.stringify(value);
      }
      
      // Escape quotes and wrap in quotes
      value = String(value).replace(/"/g, '""');
      return `"${value}"`;
    }).join(',');
  }).join('\n');
  
  // Combine header and rows
  const csv = csvHeader + csvRows;
  
  // Create blob and download
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}-${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
