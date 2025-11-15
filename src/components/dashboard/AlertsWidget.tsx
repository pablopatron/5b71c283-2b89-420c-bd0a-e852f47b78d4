import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, CloudLightning, Droplets, Bug } from 'lucide-react';
export const AlertsWidget: React.FC = () => {
  const navigate = useNavigate();
  return <div className="bg-white rounded-lg shadow p-6 h-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold">Alerts & Notifications</h3>
        <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
          2 New
        </span>
      </div>
      <div className="space-y-4">
        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
          <div className="flex">
            <AlertTriangle className="h-5 w-5 text-red-500 mr-2" />
            <div>
              <div className="font-medium text-red-800">
                Pest Alert: Fall Armyworm
              </div>
              <div className="text-sm text-red-700">
                Detected in North Field - Immediate action required
              </div>
              <div className="text-xs text-gray-500 mt-1">2 hours ago</div>
            </div>
          </div>
        </div>
        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded">
          <div className="flex">
            <Droplets className="h-5 w-5 text-amber-500 mr-2" />
            <div>
              <div className="font-medium text-amber-800">
                Low Soil Moisture
              </div>
              <div className="text-sm text-amber-700">
                East Field below 30% - Irrigation recommended
              </div>
              <div className="text-xs text-gray-500 mt-1">5 hours ago</div>
            </div>
          </div>
        </div>
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
          <div className="flex">
            <CloudLightning className="h-5 w-5 text-blue-500 mr-2" />
            <div>
              <div className="font-medium text-blue-800">Weather Warning</div>
              <div className="text-sm text-blue-700">
                Heavy rainfall expected tomorrow - Prepare drainage
              </div>
              <div className="text-xs text-gray-500 mt-1">Yesterday</div>
            </div>
          </div>
        </div>
        <div className="bg-gray-50 border-l-4 border-gray-300 p-4 rounded">
          <div className="flex">
            <Bug className="h-5 w-5 text-gray-500 mr-2" />
            <div>
              <div className="font-medium text-gray-800">
                Pest Alert: Resolved
              </div>
              <div className="text-sm text-gray-600">
                Aphid infestation in West Field treated successfully
              </div>
              <div className="text-xs text-gray-500 mt-1">2 days ago</div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <button onClick={() => navigate('/alerts')} className="text-green-600 text-sm font-medium hover:text-green-700">
          View all alerts
        </button>
      </div>
    </div>;
};