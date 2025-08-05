import React, { useState, useEffect } from 'react';
import { AnalysisOption } from '../types';

interface DataInputProps {
  option: AnalysisOption | null;
  onAnalyze: (data: string | number[]) => void;
}

const DataInput: React.FC<DataInputProps> = ({ option, onAnalyze }) => {
  const [textData, setTextData] = useState('');
  const [numbersData, setNumbersData] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setTextData('');
    setNumbersData('');
    setError('');
  }, [option]);

  const handleSubmit = () => {
    if (!option) return;

    try {
      if (option.inputType === 'text') {
        if (!textData.trim()) {
          setError('Por favor ingresa un texto válido');
          return;
        }
        onAnalyze(textData);
      } else {
        const numbers = numbersData.split(',')
          .map(num => num.trim())
          .filter(num => num !== '')
          .map(num => {
            const parsed = parseFloat(num);
            if (isNaN(parsed)) throw new Error(`"${num}" no es un número válido`);
            return parsed;
          });

        if (numbers.length === 0) {
          setError('Por favor ingresa al menos un número');
          return;
        }

        onAnalyze(numbers);
      }
      setError('');
    } catch (err: any) {
      setError(err.message || 'Datos inválidos');
    }
  };

  if (!option) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center text-gray-500">
        Selecciona un tipo de análisis para comenzar
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <h3 className="font-semibold text-gray-800 mb-4">Entrada de datos</h3>
      
      {option.inputType === 'text' ? (
        <div>
          <textarea
            value={textData}
            onChange={(e) => setTextData(e.target.value)}
            placeholder="Escribe o pega tu texto aquí..."
            className="w-full h-32 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      ) : (
        <div>
          <input
            type="text"
            value={numbersData}
            onChange={(e) => setNumbersData(e.target.value)}
            placeholder="Ingresa números separados por comas (ej: 5, 8.2, 10)"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <p className="text-sm text-gray-500 mt-2">
            Separa los números con comas (ej: 5, 8.2, 10)
          </p>
        </div>
      )}
      
      {error && (
        <div className="mt-3 text-red-500 text-sm">
          {error}
        </div>
      )}
      
      <button
        onClick={handleSubmit}
        className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-200"
      >
        Realizar Análisis
      </button>
    </div>
  );
};

export default DataInput;