import React, { useState } from 'react';
import { Save, X, MapPin, Calendar, Syringe } from 'lucide-react';
import type { Child, VaccinationEvent, VaccineSchedule } from '../../types';

interface VaccinationFormProps {
  children: Child[];
  schedule: VaccineSchedule | null;
  onSubmit: (vaccination: Omit<VaccinationEvent, 'id' | 'createdAt'>) => void;
  onCancel: () => void;
  currentUser: string;
}

const VaccinationForm: React.FC<VaccinationFormProps> = ({ 
  children, 
  schedule, 
  onSubmit, 
  onCancel,
  currentUser 
}) => {
  const [formData, setFormData] = useState({
    childId: '',
    vaccineId: '',
    vaccineName: '',
    dateAdministered: new Date().toISOString().split('T')[0],
    location: '',
    batchNumber: '',
    manufacturer: '',
    expiryDate: '',
    adverseEvents: '',
    verified: true
  });
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const selectedChild = children.find(c => c.id === formData.childId);
  const availableVaccines = schedule?.vaccines || [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    const newErrors: { [key: string]: string } = {};
    if (!formData.childId) newErrors.childId = 'Please select a child';
    if (!formData.vaccineId) newErrors.vaccineId = 'Please select a vaccine';
    if (!formData.dateAdministered) newErrors.dateAdministered = 'Date is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit({
      childId: formData.childId,
      vaccineId: formData.vaccineId,
      vaccineName: formData.vaccineName,
      dateAdministered: formData.dateAdministered,
      administeredBy: currentUser,
      location: formData.location.trim(),
      batchNumber: formData.batchNumber || undefined,
      manufacturer: formData.manufacturer || undefined,
      expiryDate: formData.expiryDate || undefined,
      adverseEvents: formData.adverseEvents || undefined,
      verified: formData.verified
    });
  };

  const handleVaccineSelect = (vaccineId: string) => {
    const vaccine = availableVaccines.find(v => v.id === vaccineId);
    setFormData(prev => ({
      ...prev,
      vaccineId,
      vaccineName: vaccine ? `${vaccine.vaccineName} (Dose ${vaccine.dose})` : ''
    }));
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Syringe className="w-5 h-5 text-teal-600" />
            <h2 className="text-lg font-semibold text-gray-900">Record Vaccination</h2>
          </div>
          <button
            onClick={onCancel}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Child Selection */}
        <div>
          <label htmlFor="childId" className="block text-sm font-medium text-gray-700 mb-2">
            Select Child *
          </label>
          <select
            id="childId"
            required
            value={formData.childId}
            onChange={(e) => setFormData({ ...formData, childId: e.target.value })}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
              errors.childId ? 'border-red-300' : 'border-gray-300'
            }`}
          >
            <option value="">Choose a child...</option>
            {children.map((child) => (
              <option key={child.id} value={child.id}>
                {child.name} (ID: {child.childId}) - {child.dateOfBirth}
              </option>
            ))}
          </select>
          {errors.childId && <p className="text-sm text-red-600 mt-1">{errors.childId}</p>}
          
          {selectedChild && (
            <div className="mt-3 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>{selectedChild.name}</strong> - {
                  Math.floor((new Date().getTime() - new Date(selectedChild.dateOfBirth).getTime()) / (1000 * 60 * 60 * 24 * 7))
                } weeks old
              </p>
            </div>
          )}
        </div>

        {/* Vaccine Selection */}
        <div>
          <label htmlFor="vaccineId" className="block text-sm font-medium text-gray-700 mb-2">
            Select Vaccine *
          </label>
          <select
            id="vaccineId"
            required
            value={formData.vaccineId}
            onChange={(e) => handleVaccineSelect(e.target.value)}
            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
              errors.vaccineId ? 'border-red-300' : 'border-gray-300'
            }`}
            disabled={!formData.childId}
          >
            <option value="">Choose a vaccine...</option>
            {availableVaccines.map((vaccine) => (
              <option key={vaccine.id} value={vaccine.id}>
                {vaccine.vaccineName} (Dose {vaccine.dose}) - Due at {vaccine.ageInWeeks} weeks
              </option>
            ))}
          </select>
          {errors.vaccineId && <p className="text-sm text-red-600 mt-1">{errors.vaccineId}</p>}
        </div>

        {/* Administration Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="dateAdministered" className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="inline w-4 h-4 mr-1" />
              Date Administered *
            </label>
            <input
              id="dateAdministered"
              type="date"
              required
              value={formData.dateAdministered}
              onChange={(e) => setFormData({ ...formData, dateAdministered: e.target.value })}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
                errors.dateAdministered ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.dateAdministered && <p className="text-sm text-red-600 mt-1">{errors.dateAdministered}</p>}
          </div>

          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
              <MapPin className="inline w-4 h-4 mr-1" />
              Location *
            </label>
            <input
              id="location"
              type="text"
              required
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
                errors.location ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="e.g., Community Health Center A"
            />
            {errors.location && <p className="text-sm text-red-600 mt-1">{errors.location}</p>}
          </div>
        </div>

        {/* Vaccine Details */}
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Vaccine Details (Optional)</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="batchNumber" className="block text-sm font-medium text-gray-700 mb-2">
                Batch Number
              </label>
              <input
                id="batchNumber"
                type="text"
                value={formData.batchNumber}
                onChange={(e) => setFormData({ ...formData, batchNumber: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                placeholder="e.g., BCG2024-001"
              />
            </div>

            <div>
              <label htmlFor="manufacturer" className="block text-sm font-medium text-gray-700 mb-2">
                Manufacturer
              </label>
              <input
                id="manufacturer"
                type="text"
                value={formData.manufacturer}
                onChange={(e) => setFormData({ ...formData, manufacturer: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                placeholder="e.g., WHO Supplier"
              />
            </div>

            <div>
              <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-2">
                Expiry Date
              </label>
              <input
                id="expiryDate"
                type="date"
                value={formData.expiryDate}
                onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Adverse Events */}
        <div>
          <label htmlFor="adverseEvents" className="block text-sm font-medium text-gray-700 mb-2">
            Adverse Events/Notes
          </label>
          <textarea
            id="adverseEvents"
            rows={3}
            value={formData.adverseEvents}
            onChange={(e) => setFormData({ ...formData, adverseEvents: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            placeholder="Record any adverse events, side effects, or additional notes..."
          />
        </div>

        {/* Verification */}
        <div className="flex items-center">
          <input
            id="verified"
            type="checkbox"
            checked={formData.verified}
            onChange={(e) => setFormData({ ...formData, verified: e.target.checked })}
            className="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
          />
          <label htmlFor="verified" className="ml-2 text-sm text-gray-700">
            I verify that this vaccination was administered correctly and all information is accurate
          </label>
        </div>

        {/* Form Actions */}
        <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Record Vaccination</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default VaccinationForm;