import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import ProvinceDetails from '../components/ProvinceDetails';

// Fallback provinces data when backend is unavailable
const fallbackProvinces = [
  { _id: 'western', name: 'Western Province', districts: ['Colombo', 'Gampaha', 'Kalutara'], projects: [], completedProjects: 0, inProgressProjects: 0, upcomingProjects: 0, progress: 0 },
  { _id: 'central', name: 'Central Province', districts: ['Kandy', 'Matale', 'Nuwara Eliya'], projects: [], completedProjects: 0, inProgressProjects: 0, upcomingProjects: 0, progress: 0 },
  { _id: 'southern', name: 'Southern Province', districts: ['Galle', 'Matara', 'Hambantota', 'Monaragala'], projects: [], completedProjects: 0, inProgressProjects: 0, upcomingProjects: 0, progress: 0 },
  { _id: 'northern', name: 'Northern Province', districts: ['Jaffna', 'Kilinochchi', 'Mannar', 'Vavuniya', 'Mullaitivu'], projects: [], completedProjects: 0, inProgressProjects: 0, upcomingProjects: 0, progress: 0 },
  { _id: 'eastern', name: 'Eastern Province', districts: ['Batticaloa', 'Ampara', 'Trincomalee'], projects: [], completedProjects: 0, inProgressProjects: 0, upcomingProjects: 0, progress: 0 },
  { _id: 'northwestern', name: 'North Western Province', districts: ['Kurunegala', 'Puttalam'], projects: [], completedProjects: 0, inProgressProjects: 0, upcomingProjects: 0, progress: 0 },
  { _id: 'northcentral', name: 'North Central Province', districts: ['Anuradhapura', 'Polonnaruwa'], projects: [], completedProjects: 0, inProgressProjects: 0, upcomingProjects: 0, progress: 0 },
  { _id: 'uvaprovince', name: 'Uva Province', districts: ['Badulla', 'Monaragala'], projects: [], completedProjects: 0, inProgressProjects: 0, upcomingProjects: 0, progress: 0 },
  { _id: 'sabaragamuwa', name: 'Sabaragamuwa Province', districts: ['Ratnapura', 'Kegalle'], projects: [], completedProjects: 0, inProgressProjects: 0, upcomingProjects: 0, progress: 0 }
];

const OurWorksPage = () => {
  const navigate = useNavigate();
  const [provinces, setProvinces] = useState(fallbackProvinces);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProvince, setSelectedProvince] = useState(null);

  useEffect(() => {
    const fetchProjectsFromBackend = async () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log('Fetching projects from backend...');
        const response = await axios.get('http://localhost:5005/api/projects');
        console.log('API Response:', response.data);
        
        const backendProjects = response.data.data || response.data || [];
        console.log('Backend Projects:', backendProjects);

        // Debug: Log all project statuses
        console.log("Projects:", backendProjects.map(p => ({
          title: p.title,
          status: p.status
        })));

        const sriLankanProvinces = fallbackProvinces.map(province => ({ ...province }));

        // Group projects by province and district
        backendProjects.forEach(project => {
          console.log('Processing project:', project);
          const provinceId = project.provinceId?.name || project.provinceId || project.provinceId;
          const districtId = project.districtId;
          
          console.log('Province ID:', provinceId, 'District ID:', districtId);
          
          const province = sriLankanProvinces.find(p => p._id === provinceId || p.name === provinceId);
          
          if (province) {
            province.projects.push(project);
            console.log('Added project to province:', province.name);

            if (project.status === 'completed') {
              province.completedProjects++;
            } else if (project.status === 'in-progress') {
              province.inProgressProjects++;
            } else {
              province.upcomingProjects++;
            }
          } else {
            console.log('No matching province found for:', provinceId);
          }
        });

        // Calculate progress for each province
        sriLankanProvinces.forEach(province => {
          const totalProjects = province.completedProjects + province.inProgressProjects + province.upcomingProjects;
          province.progress = totalProjects > 0 ? Math.round((province.completedProjects / totalProjects) * 100) : 0;
        });

        console.log('Final provinces data:', sriLankanProvinces);
        setProvinces(sriLankanProvinces);

      } catch (err) {
        console.error('OurWorksPage Error:', err);
        console.log('Backend unavailable, using fallback data');
        // Use fallback data when backend is not available
        setProvinces(fallbackProvinces);
        setError(null); // Clear error since we have fallback data
      } finally {
        setLoading(false);
      }
    };

    fetchProjectsFromBackend();
  }, []);

  // Helper function to calculate district progress
  const calculateDistrictProgress = (province, districtName) => {
    const districtProjects = province.projects.filter(project => project.districtId === districtName);
    if (districtProjects.length === 0) return 0;
    
    const completedProjects = districtProjects.filter(project => project.status === 'completed').length;
    return Math.round((completedProjects / districtProjects.length) * 100);
  };

  const handleViewDetails = (province) => {
    navigate(`/province/${province._id}`);
  };

  if (loading) return <div className="text-center mt-10">Loading...</div>;
  if (error) return <div className="text-center text-red-500 mt-10">Error loading data</div>;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-r from-green-primary to-green-secondary">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="text-white">
            <h1 className="text-4xl font-bold mb-4">Sri Lankan Provinces</h1>
            <p className="text-lg">Select a province to view districts and works</p>
          </div>
        </div>
      </section>

      {/* Province Cards */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {provinces.map((province) => (
            <div key={province._id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              {/* Province Header */}
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-green-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-xl">
                      {province.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">{province.name}</h3>
                    <p className="text-gray-600">{province.districts.length} districts</p>
                  </div>
                </div>
                
                {/* Project Status Summary */}
                <div className="grid grid-cols-3 gap-2 mb-6">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-lg font-bold text-green-700">{province.completedProjects}</div>
                    <div className="text-xs text-gray-600">Completed</div>
                  </div>
                  <div className="text-center p-3 bg-yellow-50 rounded-lg">
                    <div className="text-lg font-bold text-yellow-700">{province.inProgressProjects}</div>
                    <div className="text-xs text-gray-600">In Progress</div>
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="text-lg font-bold text-blue-700">{province.upcomingProjects}</div>
                    <div className="text-xs text-gray-600">Ongoing</div>
                  </div>
                </div>

                {/* District List with Percentages */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-gray-700 mb-3">District Progress</h4>
                  <div className="space-y-2">
                    {province.districts.map((district, index) => {
                      const progress = calculateDistrictProgress(province, district);
                      return (
                        <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                          <span className="text-sm text-gray-700">{district}</span>
                          <div className="flex items-center">
                            <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                              <div 
                                className="bg-green-500 h-2 rounded-full transition-all duration-300"
                                style={{ width: `${progress}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium text-gray-600">{progress}%</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* View Details Button */}
                <button 
                  onClick={() => handleViewDetails(province)}
                  className="flex items-center justify-center w-full bg-green-primary text-white py-3 px-4 rounded-lg hover:bg-green-secondary transition-colors font-medium"
                >
                  👉 View Details
                  <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Provincial Work Overview */}
      <section className="bg-green-50 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Provincial Work Overview</h2>
          <p className="text-center text-gray-600 mb-12">Track development across all provinces</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="text-3xl font-bold text-green-primary mb-2">{provinces.length}</div>
                <div className="text-gray-600">Provinces</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="text-3xl font-bold text-green-primary mb-2">
                  {provinces.reduce((sum, p) => sum + p.districts.length, 0)}
                </div>
                <div className="text-gray-600">Districts</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white rounded-lg p-6 shadow-md">
                <div className="text-3xl font-bold text-green-primary mb-2">
                  {provinces.reduce((sum, p) => sum + p.projects.length, 0)}
                </div>
                <div className="text-gray-600">Active Projects</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Province Details Modal */}
      {selectedProvince && (
        <ProvinceDetails 
          province={selectedProvince} 
          onClose={() => setSelectedProvince(null)} 
        />
      )}
    </div>
  );
};

export default OurWorksPage;