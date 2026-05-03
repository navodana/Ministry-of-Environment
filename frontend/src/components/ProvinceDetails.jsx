import React, { useState, useEffect } from 'react';

const ProvinceDetails = ({ province, onClose }) => {
  const [districtWorks, setDistrictWorks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDistrictWorks = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // DEBUG: Log all incoming projects and their statuses
        console.log("=== ProvinceDetails DEBUG ===");
        console.log("All Projects:", province.projects);
        console.log("Project Statuses:", province.projects?.map(p => ({ title: p.title, status: p.status, districtId: p.districtId })));
        
        // Use real province projects data from backend
        const districtWorksData = province.districts.map(districtName => {
          // Filter projects by district and status
          const completedWorks = province.projects.filter(project => 
            project.districtId === districtName && project.status === 'completed'
          );
          
          const inProgressWorks = province.projects.filter(project => 
            project.districtId === districtName && project.status === 'in-progress'
          );
          
          const upcomingWorks = province.projects.filter(project => 
            project.districtId === districtName && project.status === 'upcoming'
          );
          
          // DEBUG: Log filtering results for each district
          console.log(`District: ${districtName}`);
          console.log(`  Completed: ${completedWorks.length}`, completedWorks.map(p => p.title));
          console.log(`  In Progress: ${inProgressWorks.length}`, inProgressWorks.map(p => p.title));
          console.log(`  Upcoming: ${upcomingWorks.length}`, upcomingWorks.map(p => p.title));
          
          const totalProjects = completedWorks.length + inProgressWorks.length + upcomingWorks.length;
          const progress = totalProjects > 0 ? Math.round((completedWorks.length / totalProjects) * 100) : 0;
          
          return {
            name: districtName,
            completedWorks,
            inProgressWorks,
            upcomingWorks,
            progress
          };
        });
        
        setDistrictWorks(districtWorksData);
      } catch (err) {
        setError('Failed to load district works. Please try again later.');
        console.error('ProvinceDetails Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDistrictWorks();
  }, [province]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading district works...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 bg-green-primary text-white px-4 py-2 rounded hover:bg-green-secondary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm mb-8">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{province.name}</h2>
                <p className="text-gray-600 mt-1">Environmental Projects Overview</p>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 text-2xl font-light"
              >
                ×
              </button>
            </div>
          </div>

          {/* Province Summary */}
          <div className="px-6 py-4 bg-gray-50">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <div className="text-2xl font-bold text-gray-900">{province.districts.length}</div>
                <div className="text-sm text-gray-600">Districts</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">{province.completedProjects}</div>
                <div className="text-sm text-gray-600">Completed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-600">{province.inProgressProjects}</div>
                <div className="text-sm text-gray-600">In Progress</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">{province.upcomingProjects}</div>
                <div className="text-sm text-gray-600">Upcoming</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">{province.progress}%</div>
                <div className="text-sm text-gray-600">Progress</div>
              </div>
            </div>
          </div>
        </div>

        {/* District-wise Works */}
        {districtWorks.map((district, districtIndex) => (
          <div key={districtIndex} className="mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-primary rounded-full flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-sm">{district.name.charAt(0)}</span>
                </div>
                {district.name} District
              </div>
              <div className="flex items-center">
                <span className="text-sm text-gray-600 mr-2">Progress:</span>
                <span className="text-lg font-bold text-purple-600">{district.progress}%</span>
              </div>
            </h3>

            {/* In Progress Works */}
            <div className="bg-white rounded-lg shadow-sm mb-6">
              <div className="px-6 py-4 border-b border-gray-200 bg-yellow-50">
                <h4 className="text-lg font-medium text-yellow-800">In Progress Works</h4>
              </div>
              <div className="p-6">
                {district.inProgressWorks.length === 0 ? (
                  <p className="text-gray-500 text-center">No in-progress works in this district.</p>
                ) : (
                  <div className="space-y-4">
                    {district.inProgressWorks.map((work, index) => (
                      <div key={index} className="border-l-4 border-yellow-500 pl-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h5 className="font-medium text-gray-900">{work.title}</h5>
                            <p className="text-gray-600 text-sm mt-1">{work.description}</p>
                            <p className="text-gray-500 text-xs mt-2">
                              <strong>Budget:</strong> {work.budget}
                            </p>
                            <p className="text-gray-500 text-xs mt-2">
                              <strong>Start Date:</strong> {work.startDate || 'Not specified'}
                            </p>
                            <p className="text-gray-500 text-xs mt-2">
                              <strong>Status:</strong> 
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                In Progress
                              </span>
                            </p>
                            <p className="text-gray-500 text-xs mt-2">
                              <strong>Progress:</strong> {district.progress}%
                            </p>
                            <p className="text-gray-500 text-xs mt-2">
                              <strong>Updated:</strong> {work.updatedAt ? new Date(work.updatedAt).toLocaleDateString() : 'Not specified'}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                              View Details
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Completed Works */}
            <div className="bg-white rounded-lg shadow-sm mb-6">
              <div className="px-6 py-4 border-b border-gray-200 bg-green-50">
                <h4 className="text-lg font-medium text-green-800">Completed Works</h4>
              </div>
              <div className="p-6">
                {district.completedWorks.length === 0 ? (
                  <p className="text-gray-500 text-center">No completed works in this district.</p>
                ) : (
                  <div className="space-y-4">
                    {district.completedWorks.map((work, index) => (
                      <div key={index} className="border-l-4 border-green-500 pl-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h5 className="font-medium text-gray-900">{work.title}</h5>
                            <p className="text-gray-600 text-sm mt-1">{work.description}</p>
                            <p className="text-gray-500 text-xs mt-2">
                              <strong>Budget:</strong> {work.budget}
                            </p>
                            <p className="text-gray-500 text-xs mt-2">
                              <strong>Completed:</strong> {work.completionDate}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              Completed
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Upcoming Works */}
            <div className="bg-white rounded-lg shadow-sm">
              <div className="px-6 py-4 border-b border-gray-200 bg-blue-50">
                <h4 className="text-lg font-medium text-blue-800">📌 Upcoming Works</h4>
              </div>
              <div className="p-6">
                {district.upcomingWorks.length === 0 ? (
                  <p className="text-gray-500 text-center">No upcoming works in this district.</p>
                ) : (
                  <div className="space-y-4">
                    {district.upcomingWorks.map((work, index) => (
                      <div key={index} className="border-l-4 border-blue-500 pl-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h5 className="font-medium text-gray-900">{work.title}</h5>
                            <p className="text-gray-600 text-sm mt-1">{work.description}</p>
                            <p className="text-gray-500 text-xs mt-2">
                              <strong>Budget:</strong> {work.budget || 'Not specified'}
                            </p>
                            <p className="text-gray-500 text-xs mt-2">
                              <strong>Planned Start:</strong> {work.plannedStartDate || 'Not specified'}
                            </p>
                          </div>
                          <div className="text-right">
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              Upcoming
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProvinceDetails;
