import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CloudRain, Sun, CloudDrizzle, Wind } from 'lucide-react';
export const WeatherWidget: React.FC = () => {
  const navigate = useNavigate();
  return <div className="bg-white rounded-lg shadow p-6 h-full">
      <h3 className="text-lg font-bold mb-4">Weather Forecast</h3>
      <div className="flex items-center mb-6">
        <div className="mr-4">
          <Sun className="h-12 w-12 text-yellow-500" />
        </div>
        <div>
          <div className="text-3xl font-bold">24°C</div>
          <div className="text-gray-500">Partly Cloudy</div>
        </div>
        <div className="ml-auto">
          <div className="text-sm text-gray-500">Nakuru County</div>
          <div className="text-sm text-gray-500">Updated 10 mins ago</div>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-2 mb-6">
        <div className="text-center p-2">
          <div className="text-xs text-gray-500">Now</div>
          <Sun className="h-6 w-6 text-yellow-500 mx-auto my-1" />
          <div className="font-bold">24°C</div>
        </div>
        <div className="text-center p-2">
          <div className="text-xs text-gray-500">12 PM</div>
          <Sun className="h-6 w-6 text-yellow-500 mx-auto my-1" />
          <div className="font-bold">26°C</div>
        </div>
        <div className="text-center p-2">
          <div className="text-xs text-gray-500">3 PM</div>
          <CloudRain className="h-6 w-6 text-blue-500 mx-auto my-1" />
          <div className="font-bold">23°C</div>
        </div>
        <div className="text-center p-2">
          <div className="text-xs text-gray-500">6 PM</div>
          <CloudRain className="h-6 w-6 text-blue-500 mx-auto my-1" />
          <div className="font-bold">21°C</div>
        </div>
        <div className="text-center p-2">
          <div className="text-xs text-gray-500">9 PM</div>
          <CloudDrizzle className="h-6 w-6 text-blue-500 mx-auto my-1" />
          <div className="font-bold">19°C</div>
        </div>
      </div>
      <div className="border-t border-gray-200 pt-4">
        <h4 className="font-semibold mb-3">5-Day Forecast</h4>
        <div className="space-y-3">
          <div className="flex items-center">
            <div className="w-24 text-sm">Tomorrow</div>
            <Sun className="h-5 w-5 text-yellow-500 mr-2" />
            <div className="flex-1 text-sm">Sunny</div>
            <div className="text-sm font-medium">27°C / 18°C</div>
          </div>
          <div className="flex items-center">
            <div className="w-24 text-sm">Wednesday</div>
            <CloudRain className="h-5 w-5 text-blue-500 mr-2" />
            <div className="flex-1 text-sm">Light Rain</div>
            <div className="text-sm font-medium">24°C / 17°C</div>
          </div>
          <div className="flex items-center">
            <div className="w-24 text-sm">Thursday</div>
            <CloudRain className="h-5 w-5 text-blue-500 mr-2" />
            <div className="flex-1 text-sm">Heavy Rain</div>
            <div className="text-sm font-medium">22°C / 16°C</div>
          </div>
          <div className="flex items-center">
            <div className="w-24 text-sm">Friday</div>
            <Wind className="h-5 w-5 text-gray-500 mr-2" />
            <div className="flex-1 text-sm">Windy</div>
            <div className="text-sm font-medium">25°C / 17°C</div>
          </div>
          <div className="flex items-center">
            <div className="w-24 text-sm">Saturday</div>
            <Sun className="h-5 w-5 text-yellow-500 mr-2" />
            <div className="flex-1 text-sm">Sunny</div>
            <div className="text-sm font-medium">28°C / 19°C</div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <button onClick={() => navigate('/weather')} className="text-green-600 text-sm font-medium hover:text-green-700">
          View detailed forecast
        </button>
      </div>
    </div>;
};