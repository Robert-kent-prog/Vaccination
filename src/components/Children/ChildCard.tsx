import React from 'react';
import { Calendar, MapPin, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import type { Child, Mother, ComplianceMetrics } from '../../types';

interface ChildCardProps {
  child: Child;
  mother?: Mother;
  metrics: ComplianceMetrics;
  onClick?: () => void;
}

const ChildCard: React.FC<ChildCardProps> = ({ child, mother, metrics, onClick }) => {
  const getAgeInMonths = () => {
    const birthDate = new Date(child.dateOfBirth);
    const now = new Date();
    const months = (now.getFullYear() - birthDate.getFullYear()) * 12 + (now.getMonth() - birthDate.getMonth());
    return months;
  };

  const getRiskBadge = () => {
    const colors = {
      low: 'bg-green-100 text-green-800 border-green-200',
      medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      high: 'bg-red-100 text-red-800 border-red-200'
    };

    const icons = {
      low: CheckCircle,
      medium: Clock,
      high: AlertTriangle
    };

    const Icon = icons[metrics.riskLevel];
    
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${colors[metrics.riskLevel]}`}>
        <Icon className="w-3 h-3 mr-1" />
        {metrics.riskLevel.charAt(0).toUpperCase() + metrics.riskLevel.slice(1)} Risk
      </span>
    );
  };

  return (
    <div 
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all cursor-pointer"
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">
              {child.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{child.name}</h3>
            <p className="text-sm text-gray-500">ID: {child.childId}</p>
          </div>
        </div>
        {getRiskBadge()}
      </div>

      {/* Basic Info */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          <span>{getAgeInMonths()} months old</span>
          <span className="text-gray-400">•</span>
          <span className="capitalize">{child.gender}</span>
        </div>
        
        {mother && (
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4" />
            <span>{mother.name} - {mother.phone}</span>
          </div>
        )}
      </div>

      {/* Vaccination Status */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-700">Vaccination Progress</span>
          <span className="text-sm font-bold text-gray-900">{metrics.complianceRate}%</span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-teal-500 to-blue-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${metrics.complianceRate}%` }}
          />
        </div>

        <div className="grid grid-cols-3 gap-4 pt-2">
          <div className="text-center">
            <div className="text-lg font-bold text-green-600">{metrics.completedVaccines}</div>
            <div className="text-xs text-gray-500">Completed</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-red-600">{metrics.overdueVaccines}</div>
            <div className="text-xs text-gray-500">Overdue</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-blue-600">{metrics.upcomingVaccines}</div>
            <div className="text-xs text-gray-500">Upcoming</div>
          </div>
        </div>
      </div>

      {/* Medical Flags */}
      {child.medicalFlags && child.medicalFlags.length > 0 && (
        <div className="mt-4 pt-3 border-t border-gray-100">
          <div className="flex items-center space-x-1 mb-2">
            <AlertTriangle className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-medium text-gray-700">Medical Flags</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {child.medicalFlags.slice(0, 2).map((flag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full"
              >
                {flag}
              </span>
            ))}
            {child.medicalFlags.length > 2 && (
              <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                +{child.medicalFlags.length - 2} more
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChildCard;