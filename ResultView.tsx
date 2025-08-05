import React from 'react';
import { AnalysisResult, AnalysisType } from '../types';

interface ResultViewProps {
  result: AnalysisResult | null;
  loading: boolean;
}

const ResultView: React.FC<ResultViewProps> = ({ result, loading }) => {
  if (loading) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
        <div className="flex justify-center mb-4">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
        </div>
        <p className="text-gray-600">Procesando análisis...</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center text-gray-500">
        Los resultados aparecerán aquí después de realizar un análisis
      </div>
    );
  }

  if (!result.success) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <h3 className="font-semibold text-red-700 mb-2">Error en el análisis</h3>
        <p className="text-red-600">{result.result?.message || 'Ocurrió un error desconocido'}</p>
      </div>
    );
  }

  // Renderizado según el tipo de análisis
  const renderResult = () => {
    switch (result.analysisType) {
      case 'text-word-count':
        return (
          <div className="text-center">
            <div className="text-5xl font-bold text-blue-600 mb-2">{result.result}</div>
            <p className="text-gray-600">palabras encontradas en el texto</p>
          </div>
        );
        
      case 'text-character-count':
        return (
          <div className="text-center">
            <div className="text-5xl font-bold text-blue-600 mb-2">{result.result}</div>
            <p className="text-gray-600">caracteres en el texto</p>
          </div>
        );
        
      case 'data-average':
        return (
          <div className="text-center">
            <div className="text-5xl font-bold text-blue-600 mb-2">{result.result.toFixed(2)}</div>
            <p className="text-gray-600">promedio de los valores</p>
          </div>
        );
        
      case 'data-sum':
        return (
          <div className="text-center">
            <div className="text-5xl font-bold text-blue-600 mb-2">{result.result}</div>
            <p className="text-gray-600">suma total de los valores</p>
          </div>
        );
        
      case 'sentiment-analysis':
        return (
          <div>
            <div className="flex items-center justify-center mb-4">
              <div className="text-4xl mr-3">
                {result.result.score > 0 ? '' : result.result.score < 0 ? '' : ''}
              </div>
              <div>
                <div className="text-xl font-semibold">
                  {result.result.score > 0 
                    ? 'Positivo' 
                    : result.result.score < 0 
                      ? 'Negativo' 
                      : 'Neutral'}
                </div>
                <div className="text-gray-600">Puntuación: {result.result.score}</div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="bg-green-50 p-3 rounded-lg">
                <h4 className="font-medium text-green-800">Palabras positivas</h4>
                <div className="mt-2">
                  {result.result.positive.length > 0 ? (
                    result.result.positive.join(', ')
                  ) : (
                    <span className="text-gray-500">Ninguna detectada</span>
                  )}
                </div>
              </div>
              
              <div className="bg-red-50 p-3 rounded-lg">
                <h4 className="font-medium text-red-800">Palabras negativas</h4>
                <div className="mt-2">
                  {result.result.negative.length > 0 ? (
                    result.result.negative.join(', ')
                  ) : (
                    <span className="text-gray-500">Ninguna detectada</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
        
      default:
        return <div>Resultado no reconocido</div>;
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6">
      <div className="flex justify-between items-start mb-4">
        <h3 className="font-semibold text-gray-800">Resultados del Análisis</h3>
        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
          {new Date(result.timestamp).toLocaleTimeString()}
        </span>
      </div>
      
      <div className="mt-4">
        {renderResult()}
      </div>
    </div>
  );
};

export default ResultView;