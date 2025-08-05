import Excel from 'exceljs';
import path from 'path';

export const analyzeTuazarData = async () => {
  try {
    const filePath = path.resolve(__dirname, '..\..\..\src\tuazar_vertical.xlsx');
    const workbook = new Excel.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.worksheets[0];
    
    const data: any[] = [];
    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber > 1) { // Assuming the first row is the header
        const rowData: any = {};
        row.eachCell((cell, colNumber) => {
          const headerCell = worksheet.getRow(1).getCell(colNumber);
          rowData[headerCell.value as string] = cell.value;
        });
        data.push(rowData);
      }
    });

    if (data.length === 0) {
      return { message: 'El archivo de Tuazar está vacío o no se pudo leer.' };
    }

    // Example analysis: Count the number of records
    const recordCount = data.length;

    return {
      message: 'Análisis de Tuazar completado.',
      recordCount,
      // You can add more analysis here
    };
  } catch (error) {
    console.error('Error analyzing Tuazar data:', error);
    throw new Error('No se pudo analizar el archivo de Tuazar.');
  }
};