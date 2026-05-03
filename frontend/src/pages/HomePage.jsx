import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const HomePage = () => {
  const navigate = useNavigate();
  const [officials, setOfficials] = useState([]);
  const [provincialOverview, setProvincialOverview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Home Page Rendering');
        

        // Fetch officials data (keeping mock for now)
        const mockOfficials = [
          {
            id: 1,
            name: "Dr. Dammika Patabendi",
            title: "Hon. Minister of Environment",
            image: "/src/assets/Ministry Images/minister.jpg"
          },
          {
            id: 2,
            name: "Mr. Anton Jayakodi",
            title: "Hon. Deputy Minister of Environment",
            image: "/src/assets/Ministry Images/deputy-minister.jpg"
          },
          {
            id: 3,
            name: "Mr. K. R. Uduwawala",
            title: "Secretary",
            image: "/src/assets/Ministry Images/secretary.jpg"
          }
        ];

        // Fetch all projects for overview
        let allProjects = [];
        try {
          const projectsResponse = await axios.get('http://localhost:5005/api/projects');
          allProjects = projectsResponse.data.data || [];
        } catch (projectError) {
          console.warn('Failed to fetch projects, using empty array:', projectError);
          allProjects = [];
        }
        
        const completedProjects = allProjects.filter(p => p.status === 'completed').length;
        const upcomingProjects = allProjects.filter(p => p.status === 'upcoming').length;
        const totalProjects = allProjects.length;
        const progress = totalProjects > 0 ? Math.round((completedProjects / totalProjects) * 100) : 0;

        const mockOverview = {
          totalProvinces: 9,
          completedProjects,
          upcomingProjects,
          progress
        };

        setOfficials(mockOfficials);
        setProvincialOverview(mockOverview);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        console.log('Using fallback mock data');
        // Fallback to mock data on error
        const mockOfficials = [
          {
            id: 1,
            name: "Dr. Dammika Patabendi",
            title: "Hon. Minister of Environment",
            image: "/src/assets/Ministry Images/minister.jpg"
          },
          {
            id: 2,
            name: "Mr. Anton Jayakodi",
            title: "Hon. Deputy Minister of Environment",
            image: "/src/assets/Ministry Images/deputy-minister.jpg"
          },
          {
            id: 3,
            name: "Mr. K. R. Uduwawala",
            title: "Secretary",
            image: "/src/assets/Ministry Images/secretary.jpg"
          }
        ];

        const mockOverview = {
          totalProvinces: 9,
          completedProjects: 25,
          upcomingProjects: 12,
          progress: 67
        };

        setOfficials(mockOfficials);
        setProvincialOverview(mockOverview);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  console.log('Home Page Rendering - Final Return');
  
  return (
    <div className="min-h-screen">
      {/* HERO SECTION - Exact match to Figma design */}
      <section className="relative h-96 bg-gradient-to-r from-green-700 to-green-900">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="text-white max-w-3xl">
            <h1 className="text-5xl font-bold mb-4">Ministry of Environment</h1>
            <p className="text-xl mb-8">Sri Lanka</p>
            <p className="text-lg max-w-2xl leading-relaxed">
              Committed to protecting and preserving Sri Lanka's natural environment for future generations
            </p>
          </div>
        </div>
      </section>



      {/* OFFICIALS SECTION - Exact match to Figma design */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Officials</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {officials.map((official) => (
            <div key={official.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                <img 
                  src={official.image} 
                  alt={official.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%239CA3AF'%3E%3Cpath strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' /%3E%3C/svg%3E";
                  }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{official.name}</h3>
                <p className="text-gray-600 mb-4">{official.title}</p>
                <button 
                  onClick={() => navigate(`/person/${official.id}`)}
                  className="flex items-center text-green-700 hover:text-green-800 font-medium transition-colors"
                >
                  View More
                  <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROVINCIAL WORK OVERVIEW - Exact match to Figma design */}
      {provincialOverview && (
        <section className="bg-green-50 py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">Provincial Work Overview</h2>
            <p className="text-center text-gray-600 mb-12">Track development across all provinces</p>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <div className="text-3xl font-bold text-green-700 mb-2">{provincialOverview.totalProvinces}</div>
                  <div className="text-gray-600">Provinces</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <div className="text-3xl font-bold text-green-700 mb-2">{provincialOverview.upcomingProjects}</div>
                  <div className="text-gray-600">Active Projects</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-white rounded-lg p-6 shadow-md">
                  <div className="text-3xl font-bold text-green-700 mb-2">{provincialOverview.progress}%</div>
                  <div className="text-gray-600">Districts</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;
