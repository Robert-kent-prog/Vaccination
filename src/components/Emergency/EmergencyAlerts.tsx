import React, { useState } from 'react';
import { AlertTriangle, Megaphone, X, Clock, Users, MapPin, Send } from 'lucide-react';
import type { EmergencyAlert, User } from '../../types';

interface EmergencyAlertsProps {
  user: User;
  alerts: EmergencyAlert[];
  onCreateAlert?: (alert: Omit<EmergencyAlert, 'id' | 'createdAt' | 'acknowledged'>) => void;
  onAcknowledgeAlert?: (alertId: string) => void;
  onDismissAlert?: (alertId: string) => void;
}

const EmergencyAlerts: React.FC<EmergencyAlertsProps> = ({
  user,
  alerts,
  onCreateAlert,
  onAcknowledgeAlert,
  onDismissAlert
}) => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newAlert, setNewAlert] = useState({
    type: 'outbreak' as EmergencyAlert['type'],
    title: '',
    message: '',
    severity: 'warning' as EmergencyAlert['severity'],
    targetAudience: ['chw'] as EmergencyAlert['targetAudience'],
    geographicScope: [] as string[],
    actionRequired: false,
    expiresAt: '',
    relatedVaccines: [] as string[],
  });

  const getSeverityColor = (severity: EmergencyAlert['severity']) => {
    switch (severity) {
      case 'info': return 'bg-blue-50 border-blue-200 text-blue-800';
      case 'warning': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'critical': return 'bg-red-50 border-red-200 text-red-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const getSeverityIcon = (severity: EmergencyAlert['severity']) => {
    switch (severity) {
      case 'critical': return <AlertTriangle className="w-5 h-5 text-red-600" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-yellow-600" />;
      default: return <Megaphone className="w-5 h-5 text-blue-600" />;
    }
  };

  const getTypeLabel = (type: EmergencyAlert['type']) => {
    switch (type) {
      case 'outbreak': return 'Disease Outbreak';
      case 'vaccine_drive': return 'Vaccination Drive';
      case 'stock_shortage': return 'Stock Shortage';
      case 'system_maintenance': return 'System Maintenance';
      default: return type;
    }
  };

  const handleCreateAlert = () => {
    if (!newAlert.title || !newAlert.message) return;

    onCreateAlert?.({
      ...newAlert,
      createdBy: user.id,
      expiresAt: newAlert.expiresAt || undefined,
    });

    setNewAlert({
      type: 'outbreak',
      title: '',
      message: '',
      severity: 'warning',
      targetAudience: ['chw'],
      geographicScope: [],
      actionRequired: false,
      expiresAt: '',
      relatedVaccines: [],
    });
    setShowCreateForm(false);
  };

  const activeAlerts = alerts.filter(alert => 
    !alert.expiresAt || new Date(alert.expiresAt) > new Date()
  );

  const userAcknowledgedAlerts = alerts.filter(alert =>
    alert.acknowledged.includes(user.id)
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <AlertTriangle className="w-6 h-6 text-red-600" />
          <h2 className="text-xl font-bold text-gray-900">Emergency Alerts</h2>
          {activeAlerts.length > 0 && (
            <span className="px-2 py-1 bg-red-100 text-red-800 text-sm font-medium rounded-full">
              {activeAlerts.length} Active
            </span>
          )}
        </div>
        
        {user.role === 'admin' && (
          <button
            onClick={() => setShowCreateForm(true)}
            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
          >
            <Megaphone className="w-4 h-4" />
            <span>Create Alert</span>
          </button>
        )}
      </div>

      {/* Active Alerts */}
      {activeAlerts.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Active Alerts</h3>
          {activeAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-4 rounded-lg border-l-4 ${getSeverityColor(alert.severity)}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    {getSeverityIcon(alert.severity)}
                    <h4 className="font-semibold">{alert.title}</h4>
                    <span className="px-2 py-1 bg-white bg-opacity-50 text-xs font-medium rounded-full">
                      {getTypeLabel(alert.type)}
                    </span>
                  </div>
                  
                  <p className="mb-3">{alert.message}</p>
                  
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{new Date(alert.createdAt).toLocaleDateString()}</span>
                    </div>
                    
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{alert.targetAudience.join(', ')}</span>
                    </div>
                    
                    {alert.geographicScope && alert.geographicScope.length > 0 && (
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{alert.geographicScope.join(', ')}</span>
                      </div>
                    )}
                  </div>

                  {alert.relatedVaccines && alert.relatedVaccines.length > 0 && (
                    <div className="mt-2">
                      <span className="text-sm font-medium">Related Vaccines: </span>
                      <div className="inline-flex flex-wrap gap-1 mt-1">
                        {alert.relatedVaccines.map((vaccine, idx) => (
                          <span key={idx} className="px-2 py-1 bg-white bg-opacity-50 text-xs rounded-full">
                            {vaccine}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col space-y-2 ml-4">
                  {!alert.acknowledged.includes(user.id) && (
                    <button
                      onClick={() => onAcknowledgeAlert?.(alert.id)}
                      className="px-3 py-1 bg-white bg-opacity-50 hover:bg-opacity-75 text-sm font-medium rounded-lg transition-colors"
                    >
                      Acknowledge
                    </button>
                  )}
                  
                  <button
                    onClick={() => onDismissAlert?.(alert.id)}
                    className="p-1 text-gray-500 hover:text-gray-700 rounded"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Alert Form */}
      {showCreateForm && user.role === 'admin' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Create Emergency Alert</h3>
            <button
              onClick={() => setShowCreateForm(false)}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alert Type
                </label>
                <select
                  value={newAlert.type}
                  onChange={(e) => setNewAlert({ ...newAlert, type: e.target.value as EmergencyAlert['type'] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="outbreak">Disease Outbreak</option>
                  <option value="vaccine_drive">Vaccination Drive</option>
                  <option value="stock_shortage">Stock Shortage</option>
                  <option value="system_maintenance">System Maintenance</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Severity
                </label>
                <select
                  value={newAlert.severity}
                  onChange={(e) => setNewAlert({ ...newAlert, severity: e.target.value as EmergencyAlert['severity'] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="info">Information</option>
                  <option value="warning">Warning</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title
              </label>
              <input
                type="text"
                value={newAlert.title}
                onChange={(e) => setNewAlert({ ...newAlert, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Enter alert title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Message
              </label>
              <textarea
                value={newAlert.message}
                onChange={(e) => setNewAlert({ ...newAlert, message: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                placeholder="Enter detailed alert message"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target Audience
              </label>
              <div className="flex flex-wrap gap-2">
                {['admin', 'chw', 'mother', 'clinic_staff'].map((audience) => (
                  <label key={audience} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={newAlert.targetAudience.includes(audience as any)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setNewAlert({
                            ...newAlert,
                            targetAudience: [...newAlert.targetAudience, audience as any]
                          });
                        } else {
                          setNewAlert({
                            ...newAlert,
                            targetAudience: newAlert.targetAudience.filter(a => a !== audience)
                          });
                        }
                      }}
                      className="rounded border-gray-300 text-red-600 focus:ring-red-500"
                    />
                    <span className="text-sm capitalize">{audience.replace('_', ' ')}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expires At (Optional)
                </label>
                <input
                  type="datetime-local"
                  value={newAlert.expiresAt}
                  onChange={(e) => setNewAlert({ ...newAlert, expiresAt: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>

              <div className="flex items-center">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={newAlert.actionRequired}
                    onChange={(e) => setNewAlert({ ...newAlert, actionRequired: e.target.checked })}
                    className="rounded border-gray-300 text-red-600 focus:ring-red-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Action Required</span>
                </label>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateAlert}
                disabled={!newAlert.title || !newAlert.message}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
                <span>Send Alert</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* No Active Alerts */}
      {activeAlerts.length === 0 && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Megaphone className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-lg font-medium text-green-900 mb-2">No Active Alerts</h3>
          <p className="text-green-700">All systems are operating normally. No emergency alerts at this time.</p>
        </div>
      )}
    </div>
  );
};

export default EmergencyAlerts;