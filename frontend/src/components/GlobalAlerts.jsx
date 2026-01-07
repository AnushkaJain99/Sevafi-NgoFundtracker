import { useEffect, useState } from 'react';
import { useAlert } from '../contexts/AlertContext';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

const GlobalAlerts = () => {
  const { alerts, removeAlert } = useAlert();
  const [frozenAlerts, setFrozenAlerts] = useState([]);

  // Check for frozen funds and show persistent alert
  useEffect(() => {
    // This would typically come from contract events or API
    // For demo, we'll simulate it
    const checkFrozenFunds = async () => {
      // In production, check contract state or API
    };
    checkFrozenFunds();
  }, []);

  const getAlertIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5" />;
      case 'error':
        return <XCircle className="w-5 h-5" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />;
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  const getAlertStyles = (type) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'error':
        return 'bg-red-50 border-red-200 text-red-800';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      default:
        return 'bg-blue-50 border-blue-200 text-blue-800';
    }
  };

  return (
    <div className="fixed top-20 right-4 z-50 space-y-2 max-w-md">
      {alerts.map((alert) => (
        <div
          key={alert.id}
          className={`${getAlertStyles(alert.type)} border rounded-lg shadow-lg p-4 flex items-start space-x-3 transition-all duration-300 opacity-100`}
        >
          <div className="flex-shrink-0 mt-0.5">
            {getAlertIcon(alert.type)}
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium">{alert.message}</p>
          </div>
          <button
            onClick={() => removeAlert(alert.id)}
            className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}

      {/* Frozen Funds Alert - Persistent Red Banner */}
      {frozenAlerts.length > 0 && (
        <div className="bg-red-600 text-white p-4 rounded-lg shadow-lg flex items-center space-x-3 animate-pulse">
          <AlertTriangle className="w-6 h-6 flex-shrink-0" />
          <div className="flex-1">
            <p className="font-semibold">Funds Frozen!</p>
            <p className="text-sm text-red-100">
              {frozenAlerts[0].message}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default GlobalAlerts;

