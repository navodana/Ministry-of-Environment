import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const PersonDetailPage = () => {
  const { personId } = useParams();
  const navigate = useNavigate();
  const [person, setPerson] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data for officials
    const mockOfficials = [
      {
        id: 1,
        name: "Dr. Dammika Patabendi",
        title: "Hon. Minister of Environment",
        image: "/src/assets/Ministry Images/minister.jpg",
        bio: "Dr. Dammika Patabendi is a dedicated environmental leader with over 20 years of experience in environmental policy and sustainable development. He has been instrumental in implementing key environmental protection initiatives across Sri Lanka.",
        email: "minister@env.gov.lk",
        phone: "+94 11 2 888 111",
        office: "Ministry of Environment, Colombo",
        education: "PhD in Environmental Science, University of Colombo",
        experience: "20+ years in environmental policy",
        achievements: [
          "Led the National Climate Action Plan 2023",
          "Established 15 new protected areas",
          "Implemented plastic waste reduction program",
          "Chaired UN Climate Conference 2022"
        ],
        messages: [
          {
            id: 1,
            date: "2024-04-15",
            subject: "New Environmental Policy Initiative",
            content: "I am pleased to announce our new comprehensive environmental policy focusing on renewable energy and sustainable development. This initiative will create thousands of green jobs while protecting our natural heritage.",
            type: "announcement"
          },
          {
            id: 2,
            date: "2024-04-10",
            subject: "Community Engagement Program",
            content: "We are launching a nationwide community engagement program to involve citizens in environmental conservation efforts. Join us in making Sri Lanka greener and cleaner.",
            type: "program"
          },
          {
            id: 3,
            date: "2024-04-05",
            subject: "Progress Report: Q1 2024",
            content: "Our first quarter results show significant progress in waste management and renewable energy adoption. We have reduced plastic waste by 25% and increased solar energy usage by 40%.",
            type: "report"
          }
        ]
      },
      {
        id: 2,
        name: "Mr. Anton Jayakodi",
        title: "Hon. Deputy Minister of Environment",
        image: "/src/assets/Ministry Images/deputy-minister.jpg",
        bio: "Mr. Anton Jayakodi is an experienced environmental advocate with expertise in wildlife conservation and sustainable tourism. He has worked extensively on preserving Sri Lanka's biodiversity and natural ecosystems.",
        email: "deputy@env.gov.lk",
        phone: "+94 11 2 888 222",
        office: "Ministry of Environment, Colombo",
        education: "MSc in Conservation Biology, University of Peradeniya",
        experience: "15+ years in wildlife conservation",
        achievements: [
          "Developed National Wildlife Corridor Project",
          "Established 10 new wildlife sanctuaries",
          "Led anti-poaching initiatives",
          "Promoted eco-tourism development"
        ],
        messages: [
          {
            id: 1,
            date: "2024-04-14",
            subject: "Wildlife Conservation Success",
            content: "Our wildlife conservation efforts have resulted in a 30% increase in elephant population in protected areas. This is a testament to our dedicated conservation teams and community support.",
            type: "success"
          },
          {
            id: 2,
            date: "2024-04-08",
            subject: "New Marine Protection Initiative",
            content: "We are expanding our marine protection zones to cover critical coral reef ecosystems. This will help preserve marine biodiversity and support sustainable fishing communities.",
            type: "initiative"
          }
        ]
      },
      {
        id: 3,
        name: "Mr. K. R. Uduwawala",
        title: "Secretary",
        image: "/src/assets/Ministry Images/secretary.jpg",
        bio: "Mr. K. R. Uduwawala is a senior civil servant with extensive experience in environmental administration and policy implementation. He oversees the day-to-day operations of the Ministry.",
        email: "secretary@env.gov.lk",
        phone: "+94 11 2 888 333",
        office: "Ministry of Environment, Colombo",
        education: "MA in Public Administration, University of Sri Jayewardenepura",
        experience: "25+ years in public administration",
        achievements: [
          "Streamlined environmental permit processes",
          "Digitalized ministry operations",
          "Improved inter-agency coordination",
          "Established environmental monitoring systems"
        ],
        messages: [
          {
            id: 1,
            date: "2024-04-12",
            subject: "Administrative Reforms Completed",
            content: "We have successfully completed the administrative reforms to improve efficiency in environmental project approvals. Processing time has been reduced by 60%.",
            type: "administrative"
          },
          {
            id: 2,
            date: "2024-04-06",
            subject: "Digital Transformation Update",
            content: "Our digital transformation initiative is progressing well. Online services now handle 80% of routine environmental permits and applications.",
            type: "update"
          }
        ]
      }
    ];

    // Find the person by ID
    const foundPerson = mockOfficials.find(p => p.id === parseInt(personId));
    
    setTimeout(() => {
      setPerson(foundPerson);
      setLoading(false);
    }, 500);
  }, [personId]);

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

  if (!person) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Person Not Found</h2>
          <button
            onClick={() => navigate('/')}
            className="bg-green-700 text-white px-6 py-2 rounded hover:bg-green-800 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="mb-6 flex items-center text-green-700 hover:text-green-800 font-medium transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Home
        </button>

        {/* Person Header */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-green-700 to-green-900 p-8">
            <div className="flex items-center">
              <div className="w-32 h-32 bg-white rounded-full overflow-hidden mr-8">
                <img 
                  src={person.image} 
                  alt={person.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.parentElement.innerHTML = `<svg class="w-20 h-20 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>`;
                  }}
                />
              </div>
              <div className="text-white">
                <h1 className="text-3xl font-bold mb-2">{person.name}</h1>
                <p className="text-xl opacity-90">{person.title}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Personal Info */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Contact Information</h2>
              <div className="space-y-3">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-green-700 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-gray-700">{person.email}</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-green-700 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-gray-700">{person.phone}</span>
                </div>
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-green-700 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-gray-700">{person.office}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Background</h2>
              <div className="space-y-3">
                <div>
                  <h3 className="font-medium text-gray-700">Education</h3>
                  <p className="text-gray-600 text-sm">{person.education}</p>
                </div>
                <div>
                  <h3 className="font-medium text-gray-700">Experience</h3>
                  <p className="text-gray-600 text-sm">{person.experience}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Bio and Messages */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Biography</h2>
              <p className="text-gray-700 leading-relaxed">{person.bio}</p>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Key Achievements</h2>
              <ul className="space-y-2">
                {person.achievements.map((achievement, index) => (
                  <li key={index} className="flex items-start">
                    <svg className="w-5 h-5 text-green-700 mr-3 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-700">{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Messages</h2>
              <div className="space-y-4">
                {person.messages.map((message) => (
                  <div key={message.id} className="border-l-4 border-green-500 pl-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium text-gray-800">{message.subject}</h3>
                      <span className="text-sm text-gray-500">{message.date}</span>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{message.content}</p>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {message.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonDetailPage;
