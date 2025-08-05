import React from 'react';
import { AnalysisOption } from '../types';

interface AnalysisCardProps {
  option: AnalysisOption;
  selected: boolean;
  onSelect: () => void;
}

const AnalysisCard: React.FC<AnalysisCardProps> = ({ option, selected, onSelect }) => {
  return (
    <div 
      className={`border rounded-lg p-4 cursor-pointer transition-all duration-200 ${
        selected 
          ? 'border-blue-500 bg-blue-50 shadow-md transform -translate-y-1' 
          : 'border-gray-200 hover:border-blue-300 hover:bg-blue-50'
      }`}
      onClick={onSelect}
    >
      <div className="flex items-start">
        <div className="bg-blue-100 p-3 rounded-lg mr-4">
          <span className="text-blue-700 text-2xl">{option.icon}</span>
        </div>
        <div>
          <h3 className="font-semibold text-lg text-gray-800">{option.name}</h3>
          <p className="text-gray-600 text-sm mt-1">{option.description}</p>
        </div>
      </div>
    </div>
  );
};

export default AnalysisCard;