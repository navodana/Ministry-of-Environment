import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AboutPage = () => {
  const navigate = useNavigate();
  const [aboutData, setAboutData] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Mock data for about page and load projects from admin
  useEffect(() => {
    setTimeout(() => {
      // Load projects from admin localStorage
      const adminProjects = JSON.parse(localStorage.getItem('adminProjects') || '[]');
      setProjects(adminProjects);
      
      setAboutData({
        overview: {
          title: "Ministry of Environment Sri Lanka",
          description: "The Ministry of Environment is dedicated to protecting and preserving Sri Lanka's natural environment for future generations. We work tirelessly to implement sustainable development policies, promote environmental conservation, and ensure a clean and healthy environment for all citizens.",
          mission: "To protect, conserve, and manage Sri Lanka's natural resources and environment through sustainable policies and community engagement.",
          vision: "A Sri Lanka where environmental sustainability is integrated into all aspects of national development, ensuring a clean, healthy, and prosperous future for all generations.",
          establishedYear: "1990",
          employees: "2500+",
          projects: "500+"
        },
        keyFunctions: [
          {
            title: "Environmental Policy",
            description: "Develop and implement comprehensive environmental policies and regulations",
            icon: "📋"
          },
          {
            title: "Conservation Programs",
            description: "Lead national conservation efforts for biodiversity and natural habitats",
            icon: "🌿"
          },
          {
            title: "Pollution Control",
            description: "Monitor and control air, water, and soil pollution levels",
            icon: "♻️"
          },
          {
            title: "Climate Action",
            description: "Implement climate change mitigation and adaptation strategies",
            icon: "🌍"
          },
          {
            title: "Public Awareness",
            description: "Educate and engage the public on environmental protection",
            icon: "📢"
          },
          {
            title: "International Cooperation",
            description: "Collaborate with global partners on environmental initiatives",
            icon: "🤝"
          }
        ],
        achievements: [
          {
            year: "2024",
            title: "National Plastic Ban",
            description: "Successfully implemented nationwide ban on single-use plastics",
            impact: "Reduced plastic waste by 40%"
          },
          {
            year: "2023",
            title: "Green Energy Initiative",
            description: "Launched comprehensive renewable energy program",
            impact: "35% increase in solar energy adoption"
          },
          {
            year: "2022",
            title: "Mangrove Restoration",
            description: "Restored 500 hectares of mangrove forests",
            impact: "Protected coastal ecosystems and livelihoods"
          },
          {
            year: "2021",
            title: "Air Quality Improvement",
            description: "Implemented strict air quality standards",
            impact: "30% reduction in urban air pollution"
          }
        ],
        organizationalStructure: [
          {
            department: "Policy & Planning",
            head: "Dr. Ananda Perera",
            staff: 150,
            responsibilities: ["Policy Development", "Strategic Planning", "Environmental Impact Assessment"]
          },
          {
            department: "Conservation Management",
            head: "Mrs. Kumari Silva",
            staff: 200,
            responsibilities: ["Wildlife Protection", "Habitat Conservation", "Biodiversity Monitoring"]
          },
          {
            department: "Pollution Control",
            head: "Mr. Nalaka Jayasinghe",
            staff: 180,
            responsibilities: ["Air Quality", "Water Quality", "Waste Management"]
          },
          {
            department: "Climate Change",
            head: "Dr. Priyantha Kumara",
            staff: 120,
            responsibilities: ["Climate Policy", "Mitigation Projects", "Adaptation Programs"]
          }
        ]
      });
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 mb-4">
            <svg className="w-12 h-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-64 bg-gradient-to-r from-green-primary to-green-secondary">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="text-white">
            <h1 className="text-4xl font-bold mb-4">About</h1>
            <p className="text-lg">Learn about our mission and vision</p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">{aboutData.overview.title}</h2>
            <p className="text-lg text-gray-600 leading-relaxed">{aboutData.overview.description}</p>
          </div>

          {/* Mission & Vision Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-green-primary">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-primary rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Our Mission</h3>
              </div>
              <p className="text-gray-600">{aboutData.overview.mission}</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-green-secondary">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-secondary rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800">Our Vision</h3>
              </div>
              <p className="text-gray-600">{aboutData.overview.vision}</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-green-50 rounded-lg p-6 text-center">
              <div className="text-3xl font-bold text-green-primary mb-2">{aboutData.overview.establishedYear}</div>
              <div className="text-gray-600">Established</div>
            </div>
            <div className="bg-green-50 rounded-lg p-6 text-center">
              <div className="text-3xl font-bold text-green-primary mb-2">{aboutData.overview.employees}</div>
              <div className="text-gray-600">Employees</div>
            </div>
            <div className="bg-green-50 rounded-lg p-6 text-center">
              <div className="text-3xl font-bold text-green-primary mb-2">{aboutData.overview.projects}</div>
              <div className="text-gray-600">Projects</div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Functions Section */}
      <section className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Key Functions</h2>
            <p className="text-gray-600">Our core responsibilities and activities</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {aboutData.keyFunctions.map((func, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4 text-center">{func.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3 text-center">{func.title}</h3>
                <p className="text-gray-600 text-center">{func.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Recent Achievements</h2>
          <p className="text-gray-600">Our latest accomplishments and their impact</p>
        </div>

        <div className="max-w-4xl mx-auto">
          {aboutData.achievements.map((achievement, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6 mb-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start">
                <div className="bg-green-primary text-white rounded-full w-12 h-12 flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="font-bold">{achievement.year}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{achievement.title}</h3>
                  <p className="text-gray-600 mb-2">{achievement.description}</p>
                  <div className="flex items-center text-green-600 font-medium">
                    <svg className="w-5 h-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                    {achievement.impact}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Organizational Structure Section */}
      <section className="bg-green-50 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Organizational Structure</h2>
            <p className="text-gray-600">Meet our departments and their leadership</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {aboutData.organizationalStructure.map((dept, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 bg-green-primary rounded-full flex items-center justify-center mr-4">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">{dept.department}</h3>
                    <p className="text-gray-600">{dept.head}</p>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="flex items-center text-gray-600 mb-2">
                    <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    {dept.staff} Staff Members
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Key Responsibilities:</h4>
                  <ul className="space-y-1">
                    {dept.responsibilities.map((resp, respIndex) => (
                      <li key={respIndex} className="flex items-center text-gray-600">
                        <svg className="w-4 h-4 mr-2 text-green-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
