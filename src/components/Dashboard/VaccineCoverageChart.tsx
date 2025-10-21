import React from 'react';
import { BarChart3 } from 'lucide-react';

interface VaccineCoverageChartProps {
  data: { [key: string]: number };
}

const VaccineCoverageChart: React.FC<VaccineCoverageChartProps> = ({ data }) => {
  const maxPercentage = Math.max(...Object.values(data));
  
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <BarChart3 className="w-5 h-5 text-teal-600" />
        <h3 className="text-lg font-semibold text-gray-900">Vaccine Coverage</h3>
      </div>
      
      <div className="space-y-4">
        {Object.entries(data).map(([vaccine, percentage]) => (
          <div key={vaccine}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">{vaccine}</span>
              <span className="text-sm font-semibold text-gray-900">{percentage.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-teal-500 to-blue-500 h-3 rounded-full transition-all duration-300"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      
      {Object.keys(data).length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p>No vaccination data available</p>
        </div>
      )}
    </div>
  );
};

export default VaccineCoverageChart;