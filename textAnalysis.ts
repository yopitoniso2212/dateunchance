export const analyzeText = (type: string, text: string) => {
  switch (type) {
    case 'text-word-count':
      return text.split(/\s+/).filter(word => word.length > 0).length;
    
    case 'text-character-count':
      return text.length;
      
    default:
      throw new Error(`Tipo de análisis de texto no soportado: ${type}`);
  }
};