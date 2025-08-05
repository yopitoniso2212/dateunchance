export const analyzeData = (type: string, numbers: number[]) => {
  if (!Array.isArray(numbers)) {
    throw new Error('Datos inválidos: se esperaba un array de números');
  }

  switch (type) {
    case 'data-average':
      return numbers.reduce((sum, num) => sum + num, 0) / numbers.length;
    
    case 'data-sum':
      return numbers.reduce((sum, num) => sum + num, 0);
      
    default:
      throw new Error(`Tipo de análisis de datos no soportado: ${type}`);
  }
};