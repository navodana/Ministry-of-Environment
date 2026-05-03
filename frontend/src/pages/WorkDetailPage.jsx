import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const WorkDetailPage = () => {
  const { workId } = useParams();
  const navigate = useNavigate();
  const [work, setWork] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWorkDetails = async () => {
      try {
        console.log('Fetching work details for ID:', workId);
        
        // Try to fetch from backend API first
        const response = await axios.get(`http://localhost:5005/api/projects/${workId}`);
        const workData = response.data.data || response.data;
        
        if (workData) {
          console.log('Found work from backend:', workData);
          setWork(workData);
        } else {
          // Fallback to localStorage if backend doesn't have it
          const works = JSON.parse(localStorage.getItem('adminProjects') || '[]');
          const foundWork = works.find(w => w.id === parseInt(workId) || w._id === workId);
          
          if (foundWork) {
            console.log('Found work from localStorage:', foundWork);
            setWork(foundWork);
          }
        }
      } catch (error) {
        console.error('Error fetching work details:', error);
        
        // Fallback to localStorage on error
        const works = JSON.parse(localStorage.getItem('adminProjects') || '[]');
        const foundWork = works.find(w => w.id === parseInt(workId) || w._id === workId);
        
        if (foundWork) {
          console.log('Found work from localStorage (fallback):', foundWork);
          setWork(foundWork);
        }
      }
      
      setLoading(false);
    };

    fetchWorkDetails();
  }, [workId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading work details...</p>
        </div>
      </div>
    );
  }

  if (!work) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 mb-4">
            <svg className="w-12 h-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-gray-600 mb-4">Work not found</p>
          <button
            onClick={() => navigate('/our-works')}
            className="px-4 py-2 bg-green-primary text-white rounded-md hover:bg-green-secondary"
          >
            Back to Works
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Work Details</h1>
              <p className="text-gray-600">View detailed information about this environmental project</p>
            </div>
            <button
              onClick={() => navigate('/our-works')}
              className="text-gray-600 hover:text-gray-900"
            >
              ← Back to Works
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Work Header */}
          <div className="bg-gradient-to-r from-green-primary to-green-secondary p-8">
            <div className="text-white">
              <h1 className="text-3xl font-bold mb-2">{work.title}</h1>
              <div className="flex items-center space-x-4">
                <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                  work.status === 'completed' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {work.status === 'completed' ? 'Completed' : 'Upcoming'}
                </span>
                <span className="text-sm opacity-90">
                  {work.districtId || 'Various Districts'}
                </span>
              </div>
            </div>
          </div>

          {/* Work Details */}
          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Description</h2>
                  <p className="text-gray-600 leading-relaxed">{work.description}</p>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Location</h2>
                  <div className="space-y-2">
                    <div className="flex items-center text-gray-600">
                      <svg className="w-5 h-5 mr-2 text-green-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {work.districtId || 'Multiple Locations'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Project Information</h2>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Status</label>
                      <p className="mt-1 text-gray-900">
                        <span className={`inline-flex px-2 py-1 text-sm font-semibold rounded-full ${
                          work.status === 'completed' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {work.status === 'completed' ? 'Completed' : 'Upcoming'}
                        </span>
                      </p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700">Budget</label>
                      <p className="mt-1 text-gray-900">{work.budget || 'Not specified'}</p>
                    </div>

                    {work.completionDate && (
                      <div>
                        <label className="text-sm font-medium text-gray-700">Completion Date</label>
                        <p className="mt-1 text-gray-900">
                          {new Date(work.completionDate).toLocaleDateString()}
                        </p>
                      </div>
                    )}

                    {work.plannedStartDate && (
                      <div>
                        <label className="text-sm font-medium text-gray-700">Planned Start Date</label>
                        <p className="mt-1 text-gray-900">
                          {new Date(work.plannedStartDate).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">Project Impact</h2>
                  <div className="bg-green-50 rounded-lg p-6">
                    <div className="flex items-center text-green-700">
                      <svg className="w-6 h-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="font-medium">
                        {work.status === 'completed' 
                          ? 'Successfully completed and contributing to environmental sustainability' 
                          : 'Planned to enhance environmental protection and conservation'
                        }
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkDetailPage;
