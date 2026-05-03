import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ProvinceWorksPage = () => {
  const { provinceId } = useParams();
  const navigate = useNavigate();
  const [province, setProvince] = useState(null);
  const [projects, setProjects] = useState([]);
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
        
        console.log('ProvinceWorksPage - Backend Projects:', backendProjects);
        console.log('ProvinceWorksPage - Province ID:', provinceId);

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
          
          console.log('=== ProvinceWorksPage DEBUG ===');
        console.log('Backend Projects:', backendProjects);
        console.log('Filtered Projects:', provinceProjects);
        console.log('Project Statuses:', provinceProjects?.map(p => ({ title: p.title, status: p.status, districtId: p.districtId })));
          
          const completedProjects = provinceProjects.filter(p => p.status === 'completed');
          const inProgressProjects = provinceProjects.filter(p => p.status === 'in-progress');
          const upcomingProjects = provinceProjects.filter(p => p.status === 'upcoming');
          
          console.log('Filtering Results:');
          console.log('  Completed:', completedProjects.length, completedProjects.map(p => p.title));
          console.log('  In Progress:', inProgressProjects.length, inProgressProjects.map(p => p.title));
          console.log('  Upcoming:', upcomingProjects.length, upcomingProjects.map(p => p.title));
          
          setProvince({
            ...provinceData,
            projects: provinceProjects,
            completedProjects,
            inProgressProjects,
            upcomingProjects
          });
          setProjects(provinceProjects);
        } else {
          setError('Province not found');
        }
        
      } catch (err) {
        console.error('ProvinceWorksPage Error:', err);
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
          <p className="text-gray-600">Loading province works...</p>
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

  const handleProjectClick = (projectId) => {
    navigate(`/work/${projectId}`);
  };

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
              <h1 className="text-2xl font-bold text-gray-900">{province.name} Works</h1>
              <p className="text-gray-600">Completed and upcoming environmental projects</p>
            </div>
            <button
              onClick={() => navigate('/our-works')}
              className="text-gray-600 hover:text-gray-900"
            >
              ← Back to All Works
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Province Overview */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-primary mb-2">{projects.length}</div>
              <div className="text-gray-600">Total Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">{province.completedProjects?.length || 0}</div>
              <div className="text-gray-600">Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600 mb-2">{province.inProgressProjects?.length || 0}</div>
              <div className="text-gray-600">In Progress</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{province.upcomingProjects?.length || 0}</div>
              <div className="text-gray-600">Upcoming</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-800 mb-2">{province.districts.length}</div>
              <div className="text-gray-600">Districts</div>
            </div>
          </div>
        </div>

        {/* Completed Works */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
          <div className="px-6 py-4 border-b bg-green-50">
            <h2 className="text-xl font-semibold text-gray-800">Completed Works</h2>
            <p className="text-gray-600">Successfully completed environmental projects</p>
          </div>
          
          <div className="p-6">
            {province.completedProjects && province.completedProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {province.completedProjects.map((project) => (
                  <div 
                    key={project.id}
                    onClick={() => handleProjectClick(project.id)}
                    className="bg-white border rounded-lg p-6 hover:shadow-lg cursor-pointer transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full mr-2 ${getStatusColor(project.status)}`}>
                            Completed
                          </span>
                          <h3 className="text-lg font-semibold text-gray-800">{project.title}</h3>
                        </div>
                        
                        <p className="text-gray-600 mb-3 line-clamp-2">{project.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center text-gray-600">
                            <svg className="w-4 h-4 mr-2 text-green-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {project.districtId || 'Multiple Districts'}
                          </div>
                          
                          <div className="flex items-center text-gray-600">
                            <svg className="w-4 h-4 mr-2 text-green-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3.293 1.657-.464 2.427-1.657 5.953.595A4.002 4.002 0 0112 20h4a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2h4a2 2 0 002 2v6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2h4a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2h4a2 2 0 002-2v-6z" />
                            </svg>
                            {project.budget || 'Not specified'}
                          </div>
                          
                          {project.completionDate && (
                            <div className="flex items-center text-gray-600">
                              <svg className="w-4 h-4 mr-2 text-green-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 0V7m0 4v4m0-4H4a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002 2V9a2 2 0 00-2-2h-4z" />
                              </svg>
                              {formatDate(project.completionDate)}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6a2 2 0 012-2v6a2 2 0 012-2h-6a2 2 0 00-2-2v6a2 2 0 012-2h6a2 2 0 012-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 012-2h6a2 2 0 012-2v-6z" />
                  </svg>
                </div>
                <p className="text-lg font-medium mb-2">No completed works</p>
                <p className="text-gray-600">There are no completed environmental projects in this province yet.</p>
              </div>
            )}
          </div>
        </div>

        {/* In Progress Works */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
          <div className="px-6 py-4 border-b bg-yellow-50">
            <h2 className="text-xl font-semibold text-gray-800">In Progress Works</h2>
            <p className="text-gray-600">Currently ongoing environmental projects</p>
          </div>
          
          <div className="p-6">
            {province.inProgressProjects && province.inProgressProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {province.inProgressProjects.map((project) => (
                  <div 
                    key={project.id}
                    onClick={() => handleProjectClick(project.id)}
                    className="bg-white border rounded-lg p-6 hover:shadow-lg cursor-pointer transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full mr-2 ${getStatusColor(project.status)}`}>
                            In Progress
                          </span>
                          <h3 className="text-lg font-semibold text-gray-800">{project.title}</h3>
                        </div>
                        
                        <p className="text-gray-600 mb-3 line-clamp-2">{project.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center text-gray-600">
                            <svg className="w-4 h-4 mr-2 text-green-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {project.districtId || 'Multiple Districts'}
                          </div>
                          
                          <div className="flex items-center text-gray-600">
                            <svg className="w-4 h-4 mr-2 text-green-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3.293 1.657-.464 2.427-1.657 5.953.595A4.002 4.002 0 0112 20h4a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2h4a2 2 0 002 2v6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2h4a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2h4a2 2 0 002-2v-6z" />
                            </svg>
                            {project.budget || 'Not specified'}
                          </div>
                          
                          {project.startDate && (
                            <div className="flex items-center text-gray-600">
                              <svg className="w-4 h-4 mr-2 text-green-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 0V7m0 4v4m0-4H4a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002 2V9a2 2 0 00-2-2h-4z" />
                              </svg>
                              {formatDate(project.startDate)}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6a2 2 0 012-2v6a2 2 0 012-2h-6a2 2 0 00-2-2v6a2 2 0 012-2h6a2 2 0 012-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 012-2h6a2 2 0 012-2v-6z" />
                  </svg>
                </div>
                <p className="text-lg font-medium mb-2">No in-progress works</p>
                <p className="text-gray-600">There are no ongoing environmental projects in this province yet.</p>
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Works */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b bg-blue-50">
            <h2 className="text-xl font-semibold text-gray-800">Upcoming Works</h2>
            <p className="text-gray-600">Planned environmental projects</p>
          </div>
          
          <div className="p-6">
            {province.upcomingProjects && province.upcomingProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {province.upcomingProjects.map((project) => (
                  <div 
                    key={project.id}
                    onClick={() => handleProjectClick(project.id)}
                    className="bg-white border rounded-lg p-6 hover:shadow-lg cursor-pointer transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full mr-2 ${getStatusColor(project.status)}`}>
                            Upcoming
                          </span>
                          <h3 className="text-lg font-semibold text-gray-800">{project.title}</h3>
                        </div>
                        
                        <p className="text-gray-600 mb-3 line-clamp-2">{project.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center text-gray-600">
                            <svg className="w-4 h-4 mr-2 text-green-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            {project.districtId || 'Multiple Districts'}
                          </div>
                          
                          <div className="flex items-center text-gray-600">
                            <svg className="w-4 h-4 mr-2 text-green-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3.293 1.657-.464 2.427-1.657 5.953.595A4.002 4.002 0 0112 20h4a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2h4a2 2 0 002 2v6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2h4a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2h4a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2h4a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2h4a2 2 0 002-2v-6z" />
                            </svg>
                            {project.budget || 'Not specified'}
                          </div>
                          
                          {project.plannedStartDate && (
                            <div className="flex items-center text-gray-600">
                              <svg className="w-4 h-4 mr-2 text-green-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 0V7m0 4v4m0-4H4a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002 2V9a2 2 0 00-2-2h-4z" />
                              </svg>
                              {formatDate(project.plannedStartDate)}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6a2 2 0 012-2v6a2 2 0 012-2h-6a2 2 0 00-2-2v6a2 2 0 012-2h6a2 2 0 012-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 012-2h6a2 2 0 012-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 012-2h6a2 2 0 012-2v-6z" />
                  </svg>
                </div>
                <p className="text-lg font-medium mb-2">No upcoming works</p>
                <p className="text-gray-600">There are no upcoming environmental projects planned for this province yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProvinceWorksPage;
