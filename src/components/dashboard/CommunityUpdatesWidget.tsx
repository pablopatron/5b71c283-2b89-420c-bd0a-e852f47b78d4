import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, MessageSquare, ThumbsUp } from 'lucide-react';
export const CommunityUpdatesWidget: React.FC = () => {
  const navigate = useNavigate();
  return <div className="bg-white rounded-lg shadow p-6 h-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold">Community Updates</h3>
        <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">
          5 New
        </span>
      </div>
      <div className="space-y-6">
        <div>
          <div className="flex items-center mb-2">
            <img src="https://randomuser.me/api/portraits/women/45.jpg" alt="User" className="h-8 w-8 rounded-full mr-2" />
            <div>
              <div className="font-medium">Sarah Wanjiku</div>
              <div className="text-xs text-gray-500">2 hours ago</div>
            </div>
          </div>
          <p className="text-sm text-gray-700 mb-2">
            Has anyone experienced the new fall armyworm in the Nakuru area?
            They seem to be resistant to my usual pesticide.
          </p>
          <img src="https://images.unsplash.com/photo-1622478913342-1edba49d55c3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80" alt="Crop damage" className="w-full h-32 object-cover rounded-lg mb-2" />
          <div className="flex items-center text-sm text-gray-500">
            <div className="flex items-center mr-4">
              <ThumbsUp className="h-4 w-4 mr-1" />
              <span>12</span>
            </div>
            <div className="flex items-center">
              <MessageSquare className="h-4 w-4 mr-1" />
              <span>8 replies</span>
            </div>
          </div>
        </div>
        <div>
          <div className="flex items-center mb-2">
            <img src="https://randomuser.me/api/portraits/men/67.jpg" alt="User" className="h-8 w-8 rounded-full mr-2" />
            <div>
              <div className="font-medium">Daniel Ochieng</div>
              <div className="text-xs text-gray-500">Yesterday</div>
            </div>
          </div>
          <p className="text-sm text-gray-700 mb-2">
            Just harvested my first batch of drought-resistant maize! The yield
            is impressive considering the dry season we've had.
          </p>
          <img src="https://images.unsplash.com/photo-1551649001-7a2482d98d05?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80" alt="Maize harvest" className="w-full h-32 object-cover rounded-lg mb-2" />
          <div className="flex items-center text-sm text-gray-500">
            <div className="flex items-center mr-4">
              <ThumbsUp className="h-4 w-4 mr-1" />
              <span>24</span>
            </div>
            <div className="flex items-center">
              <MessageSquare className="h-4 w-4 mr-1" />
              <span>15 replies</span>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-6 pt-4 border-t border-gray-200">
        <button onClick={() => navigate('/community')} className="bg-green-600 text-white w-full py-2 rounded-md text-sm font-medium hover:bg-green-500 flex items-center justify-center">
          <Users className="h-4 w-4 mr-2" />
          View Community Forum
        </button>
      </div>
    </div>;
};