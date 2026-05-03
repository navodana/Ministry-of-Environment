import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ProvinceDetailsPage = () => {
  const { provinceId } = useParams();
  const navigate = useNavigate();
  const [province, setProvince] = useState(null);
  const [districtProjects, setDistrictProjects] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProvinceData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch projects from backend API
        const response = await axios.get('http://localhost:5005/api/projects');
        const backendProjects = response.data.data || response.data || [];
        
        console.log('ProvinceDetailsPage - Backend Projects:', backendProjects);
        console.log('ProvinceDetailsPage - Province ID:', provinceId);

        // Find province data
        const sriLankanProvinces = [
          {
            _id: 'western',
            name: 'Western Province',
            districts: ['Colombo', 'Gampaha', 'Kalutara']
          },
          {
            _id: 'central',
            name: 'Central Province', 
            districts: ['Kandy', 'Matale', 'Nuwara Eliya']
          },
          {
            _id: 'southern',
            name: 'Southern Province',
            districts: ['Galle', 'Matara', 'Hambantota', 'Monaragala']
          },
          {
            _id: 'northern',
            name: 'Northern Province',
            districts: ['Jaffna', 'Kilinochchi', 'Mannar', 'Vavuniya', 'Mullaitivu']
          },
          {
            _id: 'eastern',
            name: 'Eastern Province',
            districts: ['Batticaloa', 'Ampara', 'Trincomalee']
          },
          {
            _id: 'northwestern',
            name: 'North Western Province',
            districts: ['Kurunegala', 'Puttalam']
          },
          {
            _id: 'northcentral',
            name: 'North Central Province',
            districts: ['Anuradhapura', 'Polonnaruwa']
          },
          {
            _id: 'uvaprovince',
            name: 'Uva Province',
            districts: ['Badulla', 'Monaragala']
          },
          {
            _id: 'sabaragamuwa',
            name: 'Sabaragamuwa Province',
            districts: ['Ratnapura', 'Kegalle']
          }
        ];
        
        const provinceData = sriLankanProvinces.find(p => p._id === provinceId);
        
        if (provinceData) {
          // Filter projects by province
          const provinceProjects = backendProjects.filter(project => {
            const projectProvinceId = project.provinceId?.name || project.provinceId || project.provinceId;
            return projectProvinceId === provinceId || projectProvinceId === provinceData.name;
          });
          
          console.log('=== ProvinceDetailsPage DEBUG ===');
          console.log('Filtered Projects:', provinceProjects);
          
          // Group projects by district
          const projectsByDistrict = {};
          provinceData.districts.forEach(district => {
            projectsByDistrict[district] = provinceProjects.filter(project => 
              project.districtId === district
            );
          });
          
          setProvince(provinceData);
          setDistrictProjects(projectsByDistrict);
        } else {
          setError('Province not found');
        }
        
      } catch (err) {
        console.error('ProvinceDetailsPage Error:', err);
        setError('Failed to load province data');
      } finally {
        setLoading(false);
      }
    };

    fetchProvinceData();
  }, [provinceId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading province details...</p>
        </div>
      </div>
    );
  }

  if (error || !province) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 mb-4">
            <svg className="w-12 h-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-gray-600 mb-4">{error || 'Province not found'}</p>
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'upcoming':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not specified';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{province.name}</h1>
              <p className="text-gray-600">Environmental projects by district</p>
            </div>
            <button
              onClick={() => navigate('/our-works')}
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Back to All Provinces
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Districts List */}
        {province.districts.map((district, districtIndex) => (
          <div key={districtIndex} className="mb-12">
            {/* District Header */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold">{district.charAt(0)}</span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{district} District</h2>
                    <p className="text-gray-600">
                      {districtProjects[district]?.length || 0} project{(districtProjects[district]?.length || 0) !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500">Total Projects</div>
                  <div className="text-2xl font-bold text-green-primary">{districtProjects[district]?.length || 0}</div>
                </div>
              </div>
            </div>

            {/* Projects Grid */}
            {districtProjects[district] && districtProjects[district].length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {districtProjects[district].map((project) => (
                  <div key={project._id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    <div className="p-6">
                      {/* Project Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">{project.title}</h3>
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(project.status)}`}>
                            {project.status === 'in-progress' ? 'In Progress' : project.status === 'completed' ? 'Completed' : 'Ongoing'}
                          </span>
                        </div>
                      </div>

                      {/* Project Description */}
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{project.description}</p>

                      {/* Project Details */}
                      <div className="space-y-3">
                        <div className="flex items-center text-sm text-gray-600">
                          <svg className="w-4 h-4 mr-2 text-green-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3.293 1.657-.464 2.427-1.657 5.953.595A4.002 4.002 0 0112 20h4a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2h4a2 2 0 002 2v6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2h4a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2h4a2 2 0 002-2v-6z" />
                          </svg>
                          <span className="font-medium">Budget:</span>
                          <span className="ml-1">{project.budget || 'Not specified'}</span>
                        </div>

                        {project.status === 'completed' && project.completionDate && (
                          <div className="flex items-center text-sm text-gray-600">
                            <svg className="w-4 h-4 mr-2 text-green-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 0V7m0 4v4m0-4H4a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002 2V9a2 2 0 00-2-2h-4z" />
                            </svg>
                            <span className="font-medium">Completed:</span>
                            <span className="ml-1">{formatDate(project.completionDate)}</span>
                          </div>
                        )}

                        {project.status === 'in-progress' && project.startDate && (
                          <div className="flex items-center text-sm text-gray-600">
                            <svg className="w-4 h-4 mr-2 text-green-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 0V7m0 4v4m0-4H4a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002 2V9a2 2 0 00-2-2h-4z" />
                            </svg>
                            <span className="font-medium">Started:</span>
                            <span className="ml-1">{formatDate(project.startDate)}</span>
                          </div>
                        )}

                        {project.status === 'upcoming' && project.plannedStartDate && (
                          <div className="flex items-center text-sm text-gray-600">
                            <svg className="w-4 h-4 mr-2 text-green-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 0V7m0 4v4m0-4H4a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002 2V9a2 2 0 00-2-2h-4z" />
                            </svg>
                            <span className="font-medium">Planned Start:</span>
                            <span className="ml-1">{formatDate(project.plannedStartDate)}</span>
                          </div>
                        )}

                        {project.timeline && (
                          <div className="flex items-center text-sm text-gray-600">
                            <svg className="w-4 h-4 mr-2 text-green-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="font-medium">Timeline:</span>
                            <span className="ml-1">{project.timeline}</span>
                          </div>
                        )}
                      </div>

                      {/* View Project Button */}
                      <div className="mt-6 pt-4 border-t border-gray-100">
                        <button
                          onClick={() => navigate(`/work/${project._id}`)}
                          className="w-full text-center bg-green-primary text-white py-2 px-4 rounded-lg hover:bg-green-secondary transition-colors font-medium text-sm"
                        >
                          View Project Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No projects in {district}</h3>
                <p className="text-gray-600">There are currently no environmental projects in this district.</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProvinceDetailsPage;
