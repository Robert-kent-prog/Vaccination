import { useState, useEffect } from 'react';
import type { OfflineData } from '../types';

export const useOffline = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [offlineData, setOfflineData] = useState<OfflineData>({
    lastSync: localStorage.getItem('lastSync') || new Date().toISOString(),
    pendingChanges: JSON.parse(localStorage.getItem('pendingChanges') || '[]'),
    conflicts: JSON.parse(localStorage.getItem('conflicts') || '[]'),
  });

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      syncPendingChanges();
    };

    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const addPendingChange = (type: 'create' | 'update' | 'delete', resource: string, data: any) => {
    const change = {
      type,
      resource,
      data,
      timestamp: new Date().toISOString(),
    };

    const updatedChanges = [...offlineData.pendingChanges, change];
    setOfflineData(prev => ({ ...prev, pendingChanges: updatedChanges }));
    localStorage.setItem('pendingChanges', JSON.stringify(updatedChanges));
  };

  const syncPendingChanges = async () => {
    if (offlineData.pendingChanges.length === 0) return;

    try {
      // Simulate API sync - in real implementation, this would sync with backend
      console.log('Syncing pending changes:', offlineData.pendingChanges);
      
      // Clear pending changes after successful sync
      setOfflineData(prev => ({
        ...prev,
        pendingChanges: [],
        lastSync: new Date().toISOString(),
      }));
      
      localStorage.setItem('pendingChanges', '[]');
      localStorage.setItem('lastSync', new Date().toISOString());
      
      return { success: true, synced: offlineData.pendingChanges.length };
    } catch (error) {
      console.error('Sync failed:', error);
      return { success: false, error: error.message };
    }
  };

  const resolveConflict = (conflictId: string, resolution: 'local' | 'server') => {
    const updatedConflicts = offlineData.conflicts.filter(c => c.id !== conflictId);
    setOfflineData(prev => ({ ...prev, conflicts: updatedConflicts }));
    localStorage.setItem('conflicts', JSON.stringify(updatedConflicts));
  };

  const getOfflineCapableData = (key: string) => {
    return JSON.parse(localStorage.getItem(`offline_${key}`) || 'null');
  };

  const setOfflineCapableData = (key: string, data: any) => {
    localStorage.setItem(`offline_${key}`, JSON.stringify(data));
  };

  return {
    isOnline,
    offlineData,
    addPendingChange,
    syncPendingChanges,
    resolveConflict,
    getOfflineCapableData,
    setOfflineCapableData,
  };
};