import React, { useState } from 'react';
import axios from 'axios';
import Header from './components/Header';
import AnalysisCard from './components/AnalysisCard';
import DataInput from './components/DataInput';
import ResultView from './components/ResultView';
import { AnalysisOption, AnalysisResult, AnalysisType } from './types';

const analysisOptions: AnalysisOption[] = [
  {
    id: 'text-word-count',
    name: 'Contador de Palabras',
    description: 'Cuenta el número de palabras en un texto',
    icon: '',
    inputType: 'text'
  },
  {
    id: 'text-character-count',
    name: 'Contador de Caracteres',
    description: 'Cuenta el número total de caracteres en un texto',
    icon: '',
    inputType: 'text'
  },
  {
    id: 'data-average',
    name: 'Promedio de Valores',
    description: 'Calcula el promedio de una lista de números',
    icon: '',
    inputType: 'numbers'
  },
  {
    id: 'data-sum',
    name: 'Suma de Valores',
    description: 'Calcula la suma total de una lista de números',
    icon: '',
    inputType: 'numbers'
  },
  {
    id: 'sentiment-analysis',
    name: 'Análisis de Sentimiento',
    description: 'Analiza el sentimiento de un texto (positivo/negativo)',
    icon: '',
    inputType: 'text'
  },
  {
    id: 'tuazar-analysis',
    name: 'Análisis de Tuazar',
    description: 'Analiza los datos del archivo tuazar_vertical.xlsx',
    icon: '',
    inputType: 'none'
  }
];

const API_URL = 'http://localhost:5000/api/analyze';

const App: React.FC = () => {
  const [selectedOption, setSelectedOption] = useState<AnalysisType | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSelectOption = (optionId: AnalysisType) => {
    setSelectedOption(optionId);
    setAnalysisResult(null);
  };

  const handleAnalyze = async (data: string | number[]) => {
    if (!selectedOption) return;

    setLoading(true);
    
    try {
      let response;
      if (selectedOption === 'tuazar-analysis') {
        response = await axios.get('http://localhost:5000/api/tuazar');
      } else {
        response = await axios.post(API_URL, {
          type: selectedOption,
          data
        });
      }
      
      setAnalysisResult(response.data);
    } catch (error) {
      setAnalysisResult({
        success: false,
        analysisType: selectedOption,
        result: { message: 'Error al procesar la solicitud' },
        timestamp: new Date()
      });
    } finally {
      setLoading(false);
    }
  };

  const currentOption = selectedOption 
    ? analysisOptions.find(opt => opt.id === selectedOption) || null
    : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <section className="mb-10">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Selecciona un tipo de análisis</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {analysisOptions.map(option => (
                <AnalysisCard
                  key={option.id}
                  option={option}
                  selected={selectedOption === option.id}
                  onSelect={() => handleSelectOption(option.id)}
                />
              ))}
            </div>
          </section>
          
          <section className="mb-10">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Ingresa tus datos</h2>
            {currentOption && currentOption.inputType !== 'none' && (
              <DataInput 
                option={currentOption} 
                onAnalyze={handleAnalyze} 
              />
            )}
            {currentOption && currentOption.inputType === 'none' && (
              <button
                onClick={() => handleAnalyze('')}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                disabled={loading}
              >
                {loading ? 'Cargando...' : 'Ejecutar Análisis'}
              </button>
            )}
          </section>
          
          <section>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Resultados</h2>
            <ResultView 
              result={analysisResult} 
              loading={loading} 
            />
          </section>
        </div>
      </main>
      
      <footer className="bg-gray-800 text-white py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p>Gammer Analytics &copy; {new Date().getFullYear()} - Herramienta de análisis interactivo</p>
        </div>
      </footer>
    </div>
  );
};

export default App;