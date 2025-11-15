import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Droplets, Thermometer, Sun } from 'lucide-react';
export const SoilConditionsWidget: React.FC = () => {
  const navigate = useNavigate();
  return <div className="bg-white rounded-lg shadow p-6 h-full">
      <h3 className="text-lg font-bold mb-4">Soil Conditions</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="border rounded-lg p-4">
          <div className="flex items-center mb-2">
            <Droplets className="h-5 w-5 text-blue-500 mr-2" />
            <span className="font-medium">Soil Moisture</span>
          </div>
          <div className="text-2xl font-bold">42%</div>
          <div className="text-xs text-gray-500">Optimal range: 35-50%</div>
          <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
            <div className="bg-blue-600 h-1.5 rounded-full" style={{
            width: '42%'
          }}></div>
          </div>
        </div>
        <div className="border rounded-lg p-4">
          <div className="flex items-center mb-2">
            <Thermometer className="h-5 w-5 text-red-500 mr-2" />
            <span className="font-medium">Soil Temperature</span>
          </div>
          <div className="text-2xl font-bold">23°C</div>
          <div className="text-xs text-gray-500">Optimal range: 20-28°C</div>
          <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
            <div className="bg-red-600 h-1.5 rounded-full" style={{
            width: '60%'
          }}></div>
          </div>
        </div>
        <div className="border rounded-lg p-4">
          <div className="flex items-center mb-2">
            <Sun className="h-5 w-5 text-yellow-500 mr-2" />
            <span className="font-medium">pH Level</span>
          </div>
          <div className="text-2xl font-bold">6.5</div>
          <div className="text-xs text-gray-500">Optimal range: 6.0-7.0</div>
          <div className="w-full bg-gray-200 rounded-full h-1.5 mt-2">
            <div className="bg-yellow-600 h-1.5 rounded-full" style={{
            width: '75%'
          }}></div>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-200 pt-4">
        <h4 className="font-semibold mb-3">Recommendations</h4>
        <ul className="space-y-2 text-sm">
          <li className="flex items-start">
            <div className="bg-green-100 p-1 rounded-full mr-2 mt-0.5">
              <Droplets className="h-3 w-3 text-green-600" />
            </div>
            <span>
              Soil moisture is optimal. No irrigation needed in the next 24
              hours.
            </span>
          </li>
          <li className="flex items-start">
            <div className="bg-green-100 p-1 rounded-full mr-2 mt-0.5">
              <Thermometer className="h-3 w-3 text-green-600" />
            </div>
            <span>
              Soil temperature is in the ideal range for maize growth.
            </span>
          </li>
          <li className="flex items-start">
            <div className="bg-green-100 p-1 rounded-full mr-2 mt-0.5">
              <Sun className="h-3 w-3 text-green-600" />
            </div>
            <span>
              pH levels are optimal. No amendments needed at this time.
            </span>
          </li>
        </ul>
      </div>
      <div className="mt-4">
        <button onClick={() => navigate('/iot-monitoring')} className="text-green-600 text-sm font-medium hover:text-green-700">
          View detailed soil analysis
        </button>
      </div>
    </div>;
};