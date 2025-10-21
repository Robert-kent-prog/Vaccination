import React from 'react';
import { Wifi, WifiOff, RefreshCw, AlertCircle } from 'lucide-react';
import { useOffline } from '../../hooks/useOffline';

const OfflineIndicator: React.FC = () => {
  const { isOnline, offlineData, syncPendingChanges } = useOffline();
  const [syncing, setSyncing] = React.useState(false);

  const handleSync = async () => {
    setSyncing(true);
    try {
      await syncPendingChanges();
    } finally {
      setSyncing(false);
    }
  };

  if (isOnline && offlineData.pendingChanges.length === 0) {
    return null; // Don't show indicator when online and no pending changes
  }

  return (
    <div className={`fixed bottom-4 right-4 z-50 ${
      isOnline ? 'bg-blue-600' : 'bg-red-600'
    } text-white rounded-lg shadow-lg p-3 max-w-sm`}>
      <div className="flex items-center space-x-2">
        {isOnline ? (
          <Wifi className="w-5 h-5" />
        ) : (
          <WifiOff className="w-5 h-5" />
        )}
        
        <div className="flex-1">
          <div className="font-medium text-sm">
            {isOnline ? 'Back Online' : 'Working Offline'}
          </div>
          
          {offlineData.pendingChanges.length > 0 && (
            <div className="text-xs opacity-90">
              {offlineData.pendingChanges.length} changes pending sync
            </div>
          )}
          
          {offlineData.conflicts.length > 0 && (
            <div className="text-xs opacity-90 flex items-center space-x-1">
              <AlertCircle className="w-3 h-3" />
              <span>{offlineData.conflicts.length} conflicts need resolution</span>
            </div>
          )}
        </div>

        {isOnline && offlineData.pendingChanges.length > 0 && (
          <button
            onClick={handleSync}
            disabled={syncing}
            className="p-1 hover:bg-white hover:bg-opacity-20 rounded transition-colors"
          >
            <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
          </button>
        )}
      </div>

      {!isOnline && (
        <div className="mt-2 text-xs opacity-90">
          Data will sync automatically when connection is restored
        </div>
      )}
    </div>
  );
};

export default OfflineIndicator;