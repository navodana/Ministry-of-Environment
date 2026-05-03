const API_BASE_URL = 'http://localhost:5005/api';

// Generic API request function
const apiRequest = async (endpoint, options = {}) => {
  try {
    // Get token from localStorage
    const token = localStorage.getItem('adminToken');
    
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || data.error || `HTTP error! status: ${response.status}`);
    }

    // Return data.data for array responses, or full data for single objects
    console.log(`API Response (${endpoint}):`, data);
    if (data.data && Array.isArray(data.data)) {
      return data.data;
    } else if (data.data && !Array.isArray(data.data)) {
      return data.data;
    }
    return data;
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error);
    
    // If it's a network/fetch error, provide more helpful message
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new Error(`Failed to connect to server at ${API_BASE_URL}. Please ensure the backend server is running on port 5005.`);
    }
    
    throw error;
  }
};

// Admin Authentication API
export const adminAPI = {
  login: (credentials) => apiRequest('/admin/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),
  logout: () => apiRequest('/admin/logout', {
    method: 'POST',
  }),
  getProfile: () => apiRequest('/admin/profile'),
  updateProfile: (data) => apiRequest('/admin/profile', {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  changePassword: (data) => apiRequest('/admin/change-password', {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  getAdmins: () => apiRequest('/admin/admins'),
  registerAdmin: (data) => apiRequest('/admin/register', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  updateAdminStatus: (id, data) => apiRequest(`/admin/admins/${id}/status`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
};

// Provinces API
export const provincesAPI = {
  getAll: () => apiRequest('/provinces'),
  getById: (id) => apiRequest(`/provinces/${id}`),
  create: (data) => apiRequest('/provinces', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id, data) => apiRequest(`/provinces/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: (id) => apiRequest(`/provinces/${id}`, {
    method: 'DELETE',
  }),
};

// Projects API
export const projectsAPI = {
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/projects${queryString ? `?${queryString}` : ''}`);
  },
  getById: (id) => apiRequest(`/projects/${id}`),
  getByDistrict: (districtId, params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/projects/district/${districtId}${queryString ? `?${queryString}` : ''}`);
  },
  getLatest: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/projects/latest${queryString ? `?${queryString}` : ''}`);
  },
  create: (data) => apiRequest('/projects', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
  update: (id, data) => apiRequest(`/projects/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  }),
  delete: (id) => apiRequest(`/projects/${id}`, {
    method: 'DELETE',
  }),
};

// Contact API
export const contactAPI = {
  send: (messageData) => apiRequest('/contact', {
    method: 'POST',
    body: JSON.stringify(messageData),
  }),
  
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiRequest(`/contact${queryString ? `?${queryString}` : ''}`);
  },
  
  getById: (id) => apiRequest(`/contact/${id}`),
  
  update: (id, updateData) => apiRequest(`/contact/${id}`, {
    method: 'PUT',
    body: JSON.stringify(updateData),
  }),
  
  delete: (id) => apiRequest(`/contact/${id}`, {
    method: 'DELETE',
  }),
  
  getStats: () => apiRequest('/contact/stats'),
};

// Health check
export const healthCheck = () => apiRequest('/health');
