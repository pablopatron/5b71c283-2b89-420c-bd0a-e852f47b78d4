import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Camera, ArrowRight } from 'lucide-react';
export const CropHealthWidget: React.FC = () => {
  const navigate = useNavigate();
  return <div className="bg-white rounded-lg shadow p-6 h-full">
      <h3 className="text-lg font-bold mb-4">Crop Health Analysis</h3>
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <div className="font-medium">Overall Health Status</div>
          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
            Healthy
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div className="bg-green-600 h-2.5 rounded-full" style={{
          width: '85%'
        }}></div>
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Poor</span>
          <span>Excellent</span>
        </div>
      </div>
      <div className="border-t border-gray-200 pt-4 mb-4">
        <h4 className="font-semibold mb-3">Recent Scans</h4>
        <div className="space-y-3">
          <div className="flex items-center">
            <img src="https://images.unsplash.com/photo-1601329098738-55005e9e2d53?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100&q=80" alt="Maize crop" className="h-12 w-12 rounded object-cover mr-3" />
            <div className="flex-1">
              <div className="font-medium">Maize - North Field</div>
              <div className="text-xs text-gray-500">Scanned 2 days ago</div>
            </div>
            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
              Healthy
            </span>
          </div>
          <div className="flex items-center">
            <img src="https://images.unsplash.com/photo-1620057657132-e3896d4e2f7d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=100&h=100&q=80" alt="Bean crop" className="h-12 w-12 rounded object-cover mr-3" />
            <div className="flex-1">
              <div className="font-medium">Beans - East Field</div>
              <div className="text-xs text-gray-500">Scanned 3 days ago</div>
            </div>
            <span className="bg-amber-100 text-amber-800 text-xs px-2 py-1 rounded-full">
              Minor Issues
            </span>
          </div>
        </div>
      </div>
      <div className="border p-4 border-dashed border-gray-300 rounded-lg bg-gray-50 flex items-center justify-center flex-col text-center">
        <Camera className="h-8 w-8 text-green-600 mb-2" />
        <div className="font-medium mb-1">Scan Your Crops</div>
        <p className="text-sm text-gray-500 mb-3">
          Take a photo to detect diseases and get recommendations
        </p>
        <button onClick={() => navigate('/disease-detection')} className="bg-green-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-green-500 flex items-center">
          Start Scan
          <ArrowRight className="h-4 w-4 ml-2" />
        </button>
      </div>
    </div>;
};