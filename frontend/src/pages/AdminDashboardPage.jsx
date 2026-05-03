        import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

// Province mapping with MongoDB ObjectIds
const provinceMapping = {
  "Western Province": "69e8b8370e01b15468a94b2f",
  "Central Province": "69e8b8370e01b15468a94b35", 
  "Southern Province": "69e8b8370e01b15468a94b3b",
  "Northern Province": "69e8b8370e01b15468a94b41",
  "Eastern Province": "69e8b8370e01b15468a94b3e",
  "North Western Province": "69e8b8370e01b15468a94b44",
  "North Central Province": "69e8b8370e01b15468a94b47",
  "Uva Province": "69e8b8370e01b15468a94b4a",
  "Sabaragamuwa Province": "69e8b8370e01b15468a94b4d"
};

const provinceDistricts = {
  "Western Province": ["Colombo", "Gampaha", "Kalutara"],
  "Central Province": ["Kandy", "Matale", "Nuwara Eliya"],
  "Southern Province": ["Galle", "Matara", "Hambantota", "Monaragala"],
  "Eastern Province": ["Batticaloa", "Ampara", "Trincomalee"],
  "Northern Province": ["Jaffna", "Kilinochchi", "Mannar", "Vavuniya", "Mullaitivu"],
  "North Western Province": ["Kurunegala", "Puttalam"],
  "North Central Province": ["Anuradhapura", "Polonnaruwa"],
  "Uva Province": ["Badulla", "Monaragala"],
  "Sabaragamuwa Province": ["Ratnapura", "Kegalle"]
};

const AdminDashboardPage = () => {
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [projectFormData, setProjectFormData] = useState({
    title: "",
    description: "",
    budget: "",
    provinceId: "",
    districtId: "",
    status: "upcoming"
  });
  const [districts, setDistricts] = useState([]);
  const [projects, setProjects] = useState([]);
  const [showManageProjects, setShowManageProjects] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  // Fetch existing projects from backend for persistent storage
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        console.log("=== FETCHING PROJECTS FROM MONGODB ===");
        const response = await axios.get('http://localhost:5005/api/projects');
        const backendProjects = response.data.data || response.data || [];
        console.log('Fetched projects from MongoDB:', backendProjects.length, 'projects');
        console.log('Project MongoDB _ids:', backendProjects.map(p => ({ _id: p._id, title: p.title })));
        
        // Validate that all projects have MongoDB _id
        const validProjects = backendProjects.filter(p => p._id);
        if (validProjects.length !== backendProjects.length) {
          console.warn('Some projects missing MongoDB _id, filtering them out');
        }
        
        setProjects(validProjects);
        console.log("=== PROJECTS LOADED FROM MONGODB ===");
      } catch (error) {
        console.error('Failed to fetch projects from MongoDB:', error);
        console.log('Backend unavailable, using empty projects array');
        // Don't show alert on initial load, just use empty array
        // This prevents blocking the interface when backend is down
        setProjects([]);
      }
    };

    fetchProjects();
  }, []);

  // Add a refresh function to ensure state synchronization
  const refreshProjects = async () => {
    try {
      console.log("=== REFRESHING PROJECTS FROM BACKEND ===");
      const response = await axios.get('http://localhost:5005/api/projects');
      const backendProjects = response.data.data || response.data || [];
      console.log('Refresh successful - fetched projects:', backendProjects.length, 'projects');
      
      const validProjects = backendProjects.filter(p => p._id);
      setProjects(validProjects);
      console.log("=== REFRESH SUCCESSFUL ===");
    } catch (error) {
      console.error('Refresh failed:', error);
    }
  };

  const handleProvinceChange = (province) => {
    setProjectFormData(prev => ({
      ...prev,
      provinceId: province,
      districtId: ""   // reset district
    }));

    setDistricts(provinceDistricts[province] || []);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) {
      console.log("Already submitting, preventing double submission");
      return;
    }

    try {
      setIsSubmitting(true);
      console.log("Project data:", projectFormData);
      
      // Validate required fields
      if (!projectFormData.title || !projectFormData.description || !projectFormData.provinceId || !projectFormData.districtId) {
        alert("Please fill in all required fields");
        return;
      }
      
      // Prepare project data for backend
      const projectData = {
        title: projectFormData.title,
        description: projectFormData.description,
        budget: projectFormData.budget,
        provinceId: provinceMapping[projectFormData.provinceId], // Send the ObjectId directly
        districtId: projectFormData.districtId,
        status: projectFormData.status
      };
      
      console.log("=== PROJECT DATA VALIDATION ===");
      console.log("Original form data:", projectFormData);
      console.log("Processed project data:", projectData);
      console.log("Title:", projectData.title, "Type:", typeof projectData.title);
      console.log("Description:", projectData.description, "Type:", typeof projectData.description);
      console.log("Budget:", projectData.budget, "Type:", typeof projectData.budget);
      console.log("Province ID:", projectData.provinceId, "Type:", typeof projectData.provinceId);
      console.log("Original province name:", projectFormData.provinceId);
      console.log("Mapped province ObjectId:", provinceMapping[projectFormData.provinceId]);
      console.log("District ID:", projectData.districtId, "Type:", typeof projectData.districtId);
      console.log("Status:", projectData.status, "Type:", typeof projectData.status);
      
      // Validate data before sending
      if (!projectData.title || projectData.title.trim() === '') {
        throw new Error("Project title is required");
      }
      if (!projectData.description || projectData.description.trim() === '') {
        throw new Error("Project description is required");
      }
      if (!projectData.provinceId) {
        throw new Error("Province is required");
      }
      
      // Validate that province mapping exists
      if (!provinceMapping[projectFormData.provinceId]) {
        throw new Error(`Province "${projectFormData.provinceId}" is not valid or not found in mapping`);
      }
      if (!projectData.districtId) {
        throw new Error("District is required");
      }
      if (!projectData.status) {
        throw new Error("Status is required");
      }
      
      console.log("Project data validation passed");
      
      if (editingProject) {
        // Use MongoDB _id as the ONLY identifier
        const projectId = editingProject._id;
        if (!projectId) {
          alert("Invalid project ID for editing");
          return;
        }
        
        console.log("Updating project with ID:", projectId);
        console.log("Update data:", projectData);
        
        // Update existing project
        const response = await axios.put(
          `http://localhost:5005/api/projects/${projectId}`,
          projectData
        );
        
        console.log("Update response:", response.data);
        
        // Validate the response contains the updated project
        const updatedProject = response.data.data || response.data;
        if (!updatedProject || !updatedProject._id) {
          throw new Error("Invalid response from backend - missing updated project data or _id");
        }
        
        // Update local state - ONLY the selected project
        setProjects(prev => {
          console.log("Before update - projects count:", prev.length);
          const updatedProjects = prev.map(p => 
            p._id === projectId
              ? updatedProject
              : p
          );
          console.log("After update - projects count:", updatedProjects.length);
          console.log("Updated project:", updatedProject);
          return updatedProjects;
        });
        
        // Refresh projects to ensure state synchronization
        await refreshProjects();
        
        alert("Project updated successfully!");
      } else {
        // Add new project
        console.log("Creating new project with data:", projectData);
        console.log("Sending to URL: http://localhost:5005/api/projects");
        
        const response = await axios.post(
          "http://localhost:5005/api/projects",
          projectData,
          {
            headers: {
              'Content-Type': 'application/json'
            }
          }
        );
        
        console.log("Backend response:", response.data);
        
        // Get the properly formatted project from backend response
        const newProject = response.data.data || response.data;
        
        if (!newProject || !newProject._id) {
          throw new Error("Invalid response from backend - missing project data or _id");
        }
        
        console.log("New project created with _id:", newProject._id);
        
        // Update local state with the new project from backend
        setProjects(prev => {
          console.log("Adding new project to state:", newProject);
          console.log("Previous projects count:", prev.length);
          const updatedProjects = [...prev, newProject];
          console.log("Updated projects count:", updatedProjects.length);
          return updatedProjects;
        });
        
        // Ensure Manage Projects section is visible and updated
        setShowManageProjects(true);
        
        // Refresh projects to ensure state synchronization
        await refreshProjects();
        
        alert("Project added successfully!");
      }
      
      setShowProjectModal(false);
      setEditingProject(null);
      
      // Reset form
      setProjectFormData({
        title: "",
        description: "",
        budget: "",
        provinceId: "",
        districtId: "",
        status: "upcoming"
      });
      
    } catch (error) {
      console.error("=== ADD PROJECT ERROR DEBUG ===");
      console.error("Full error object:", error);
      console.error("Error message:", error.message);
      console.error("Error code:", error.code);
      console.error("Error response:", error.response);
      console.error("Error status:", error.response?.status);
      console.error("Error status text:", error.response?.statusText);
      console.error("Error data:", error.response?.data);
      console.error("Error config:", error.config);
      console.error("Error request:", error.request);
      
      // Try to extract the most specific error message
      let errorMessage = "Failed to add project";
      
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      } else if (error.response?.data) {
        errorMessage = JSON.stringify(error.response.data);
      } else if (error.message) {
        errorMessage = error.message;
      } else if (error.code === 'ECONNREFUSED') {
        errorMessage = "Cannot connect to backend server. Please ensure the backend is running on port 5005.";
      } else if (error.code === 'ERR_NETWORK') {
        errorMessage = "Network error. Please check your connection and ensure backend is running.";
      }
      
      console.error("Final error message to show:", errorMessage);
      alert(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditProject = (project) => {
    try {
      // Validate project has MongoDB _id
      if (!project._id) {
        alert("Invalid project - missing MongoDB _id");
        return;
      }
      
      console.log("Editing project with MongoDB _id:", project._id);
      setEditingProject(project);
      
      // Handle provinceId - if it's an ObjectId, convert back to province name for the form
      let provinceIdForForm = project.provinceId;
      if (typeof project.provinceId === 'object' && project.provinceId?.name) {
        provinceIdForForm = project.provinceId.name;
      } else if (typeof project.provinceId === 'string') {
        // Find province name by ObjectId
        const provinceName = Object.keys(provinceMapping).find(name => 
          provinceMapping[name] === project.provinceId
        );
        provinceIdForForm = provinceName || project.provinceId;
      }
      
      // Set districts based on the province
      const provinceDistrictsList = provinceDistricts[provinceIdForForm] || [];
      setDistricts(provinceDistrictsList);
      
      setProjectFormData({
        title: project.title || "",
        description: project.description || "",
        budget: project.budget || "",
        provinceId: provinceIdForForm || "",
        districtId: project.districtId || "",
        status: project.status || "upcoming"
      });
      setShowProjectModal(true);
    } catch (error) {
      console.error("Error editing project:", error);
      alert("Failed to edit project. Please try again.");
    }
  };

  const handleDeleteProject = (project) => {
    try {
      console.log("=== HANDLE DELETE DEBUG START ===");
      console.log("Project selected for deletion:", project);
      console.log("Project _id:", project._id);
      console.log("Project id:", project.id);
      
      if (!project) {
        alert("No project selected for deletion");
        return;
      }
      setProjectToDelete(project);
      setShowDeleteModal(true);
      console.log("=== HANDLE DELETE DEBUG END ===");
    } catch (error) {
      console.error("Error preparing delete:", error);
      alert("Failed to prepare project deletion");
    }
  };

  const confirmDelete = async () => {
    if (isDeleting) {
      console.log("Already deleting, preventing double submission");
      return;
    }

    try {
      setIsDeleting(true);
      
      console.log("=== DELETE DEBUG START ===");
      console.log("Current projects count:", projects.length);
      console.log("Project to delete:", projectToDelete);
      
      // Use MongoDB _id as the ONLY identifier
      if (!projectToDelete || !projectToDelete._id) {
        alert("Invalid project for deletion - missing MongoDB _id");
        return;
      }

      const projectId = projectToDelete._id;
      console.log("Deleting project with MongoDB _id:", projectId);
      
      // Check what projects will be filtered out
      console.log("Projects before delete:", projects.map(p => ({ 
        _id: p._id, 
        title: p.title 
      })));
      
      // Delete from backend
      await axios.delete(`http://localhost:5005/api/projects/${projectId}`);
      
      // Update state by filtering out ONLY the deleted project using MongoDB _id
      setProjects(prev => {
        console.log("=== FILTERING PROJECTS IN FRONTEND ===");
        console.log("Projects before filter:", prev.length);
        console.log("Looking for project _id:", projectId);
        
        const updatedProjects = prev.filter(p => {
          const shouldKeep = p._id !== projectId;
          console.log(`Project ${p.title}: _id=${p._id}, keep=${shouldKeep}`);
          return shouldKeep;
        });
        
        console.log("Projects after filter:", updatedProjects.length);
        console.log("=== FILTERING PROJECTS END ===");
        return updatedProjects;
      });
      
      setShowDeleteModal(false);
      setProjectToDelete(null);
      
      // Refresh projects to ensure state synchronization
      await refreshProjects();
      
      alert("Project deleted successfully!");
      console.log("=== DELETE DEBUG END ===");
    } catch (error) {
      console.error("Delete project error:", error);
      const errorMessage = error.response?.data?.message || error.message || "Failed to delete project";
      alert(errorMessage);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-green-primary rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5a2 2 0 012 2v4H8V5z" />
                  </svg>
                </div>
              </div>
              <div className="ml-4">
                <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-sm text-gray-500">Ministry of Environment</p>
              </div>
              <div className="w-10 h-10 bg-green-primary rounded-full flex items-center justify-center">
                <span className="text-white font-medium">A</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">Admin User</p>
                <p className="text-xs text-gray-500 capitalize">admin</p>
              </div>
              <button
                onClick={() => navigate('/')}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Add Projects Card */}
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setShowProjectModal(true)}>
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-green-primary rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <h3 className="ml-3 text-lg font-medium text-gray-900">Add New Project</h3>
            </div>
            <p className="text-gray-600">Create and add new environment projects to the system</p>
          </div>

          {/* Manage Projects Card */}
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setShowManageProjects(true)}>
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 className="ml-3 text-lg font-medium text-gray-900">Manage Projects</h3>
            </div>
            <p className="text-gray-600">View, edit, and manage existing environment projects</p>
          </div>

          {/* Contact Messages Card */}
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/admin/contact-messages')}>
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="ml-3 text-lg font-medium text-gray-900">Contact Messages</h3>
            </div>
            <p className="text-gray-600">View and respond to public contact messages</p>
          </div>

          {/* View Public Site Card */}
          <div className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => window.open('/', '_blank')}>
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9 9m9-9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <h3 className="ml-3 text-lg font-medium text-gray-900">View Public Site</h3>
            </div>
            <p className="text-gray-600">Open and view the public website</p>
          </div>
        </div>

        {/* Manage Projects Section */}
        {showManageProjects && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[80vh] overflow-y-auto">
              <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <h3 className="text-lg font-semibold text-gray-900">Manage Projects</h3>
                  <button
                    onClick={refreshProjects}
                    className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 transition-colors text-sm"
                  >
                    Refresh
                  </button>
                </div>
                <button
                  onClick={() => setShowManageProjects(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="px-6 py-4">
                {projects.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No projects found. Add your first project to get started.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Province</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">District</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Budget</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {projects.map((project) => (
                          <tr key={project._id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{project.title}</td>
                            <td className="px-6 py-4 text-sm text-gray-500">{project.description}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
    {(() => {
      if (typeof project.provinceId === 'object' && project.provinceId?.name) {
        return project.provinceId.name;
      } else if (typeof project.provinceId === 'string') {
        const provinceName = Object.keys(provinceMapping).find(name => 
          provinceMapping[name] === project.provinceId
        );
        return provinceName || project.provinceId;
      }
      return project.provinceId;
    })()}
  </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{project.districtId}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{project.budget}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                project.status === 'completed' ? 'bg-green-100 text-green-800' :
                                project.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {project.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <button
                                onClick={() => handleEditProject(project)}
                                className="text-indigo-600 hover:text-indigo-900 mr-3"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteProject(project)}
                                className="text-red-600 hover:text-red-900"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Delete Project</h3>
              </div>
              <div className="px-6 py-4">
                <p className="text-gray-600 mb-4">
                  Are you sure you want to delete this project "{projectToDelete?.title}"? This action cannot be undone.
                </p>
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={() => setShowDeleteModal(false)}
                    className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={confirmDelete}
                    disabled={isDeleting}
                    className={`px-4 py-2 rounded-md transition-colors ${
                      isDeleting 
                        ? 'bg-gray-400 text-gray-200 cursor-not-allowed' 
                        : 'bg-red-600 text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2'
                    }`}
                  >
                    {isDeleting ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Add Project Modal */}
        {showProjectModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">{editingProject ? 'Edit Project' : 'Add New Project'}</h3>
              </div>
              <div className="px-6 py-4">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Project Title</label>
                    <input
                      type="text"
                      value={projectFormData.title}
                      onChange={(e) => setProjectFormData({...projectFormData, title: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter project title"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                      value={projectFormData.description}
                      onChange={(e) => setProjectFormData({...projectFormData, description: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows="3"
                      placeholder="Enter project description"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Province</label>
                      <select
                        value={projectFormData.provinceId}
                        onChange={(e) => handleProvinceChange(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="">Select Province</option>
                        {Object.keys(provinceDistricts).map((province) => (
                          <option key={province} value={province}>
                            {province}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">District</label>
                      <select
                        value={projectFormData.districtId}
                        onChange={(e) => setProjectFormData({...projectFormData, districtId: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        disabled={!projectFormData.provinceId}
                      >
                        <option value="">Select District</option>
                        {districts.map((district) => (
                          <option key={district} value={district}>
                            {district}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Budget</label>
                    <input
                      type="text"
                      value={projectFormData.budget}
                      onChange={(e) => setProjectFormData({...projectFormData, budget: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter project budget"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                      value={projectFormData.status}
                      onChange={(e) => setProjectFormData({...projectFormData, status: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="upcoming">Upcoming</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>

                  <div className="flex justify-end space-x-3 pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`px-6 py-2 rounded-md transition-colors ${
                        isSubmitting 
                          ? 'bg-gray-400 text-gray-200 cursor-not-allowed' 
                          : 'bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2'
                      }`}
                    >
                      {isSubmitting ? 'Saving...' : 'Save Project'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowProjectModal(false);
                        setProjectFormData({
                          title: "",
                          description: "",
                          budget: "",
                          provinceId: "",
                          districtId: "",
                          status: "upcoming"
                        });
                      }}
                      className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>

    </div>
  );
};

export default AdminDashboardPage;