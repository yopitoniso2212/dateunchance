import React from 'react';
import { FaChartLine } from 'react-icons/fa';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-6 shadow-lg">
      <div className="container mx-auto px-4 flex items-center">
        <FaChartLine className="text-3xl mr-3" />
        <div>
          <h1 className="text-2xl font-bold">Gammer Analytics</h1>
          <p className="text-blue-100 text-sm mt-1">
            Herramienta interactiva de análisis de datos
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;