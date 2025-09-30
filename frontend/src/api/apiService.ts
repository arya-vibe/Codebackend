// API Service Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

const getToken = () => localStorage.getItem("access_token");

// Default headers for all API requests
const getDefaultHeaders = () => {
  const token = localStorage.getItem("token") || "";
  const tenant = localStorage.getItem("tenantId") || import.meta.env.VITE_TENANT_ID;
  const internalToken =
    localStorage.getItem("internalToken") || import.meta.env.VITE_INTERNAL_REGISTER_DB_TOKEN;

  return {
    "Content-Type": "application/json",
    "Authorization": token ? `Bearer ${token}` : "",
    "X-Tenant-Username": tenant || "",
    "X-Internal-Token": internalToken || "",
  };
};




// Generic API fetch function
export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const config: RequestInit = {
    ...options,
    headers: {
      ...getDefaultHeaders(),
      ...options.headers, // allows custom headers to override defaults
    },
  };

  try {
    const response = await fetch(url, config);

    if (response.status === 401) {
      // 🔁 Handle token refresh here if your backend provides refresh endpoint
      // Example:
      // const newToken = await refreshAuthToken();
      // localStorage.setItem("token", newToken);
      // retry request with new token
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ detail: "Network error" }));
      throw new Error(errorData.detail || `HTTP ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API Error for ${endpoint}:`, error);
    throw error;
  }
};


// Specific API methods
export const apiService = {
  // GET request
  get: (endpoint: string) => apiFetch(endpoint, { method: 'GET' }),
  
  // POST request
  post: (endpoint: string, data: any) => 
    apiFetch(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  // PUT request
  put: (endpoint: string, data: any) =>
    apiFetch(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  
  // DELETE request
  delete: (endpoint: string) =>
    apiFetch(endpoint, { method: 'DELETE' }),
  
  // PATCH request
  patch: (endpoint: string, data: any) =>
    apiFetch(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
};

// Stock Items API
export const stockItemsAPI = {
  getAll: () => apiService.get('/stock-items/'),
  getById: (id: number) => apiService.get(`/stock-items/${id}/`),
  create: (data: any) => apiService.post('/stock-items/', data),
  update: (id: number, data: any) => apiService.put(`/stock-items/${id}/`, data),
  delete: (id: number) => apiService.delete(`/stock-items/${id}/`),
};

// GDN API
export const gdnAPI = {
  getAll: () => apiService.get('/gdn/'),
  getById: (id: number) => apiService.get(`/gdn/${id}/`),
  create: (data: any) => apiService.post('/gdn/', data),
  update: (id: number, data: any) => apiService.put(`/gdn/${id}/`, data),
  delete: (id: number) => apiService.delete(`/gdn/${id}/`),
};

// Services API
export const servicesAPI = {
  getAll: () => apiService.get('/services/'),
  getById: (id: number) => apiService.get(`/services/${id}/`),
  create: (data: any) => apiService.post('/services/', data),
  update: (id: number, data: any) => apiService.put(`/services/${id}/`, data),
  delete: (id: number) => apiService.delete(`/services/${id}/`),
};

// Service Groups API
export const serviceGroupsAPI = {
  getAll: () => apiService.get('/service-groups/'),
  getById: (id: number) => apiService.get(`/service-groups/${id}/`),
  create: (data: any) => apiService.post('/service-groups/', data),
  update: (id: number, data: any) => apiService.put(`/service-groups/${id}/`, data),
  delete: (id: number) => apiService.delete(`/service-groups/${id}/`),
};

// Service Sub Groups API
export const serviceSubGroupsAPI = {
  getAll: () => apiService.get('/service-sub-groups/'),
  getById: (id: number) => apiService.get(`/service-sub-groups/${id}/`),
  create: (data: any) => apiService.post('/service-sub-groups/', data),
  update: (id: number, data: any) => apiService.put(`/service-sub-groups/${id}/`, data),
  delete: (id: number) => apiService.delete(`/service-sub-groups/${id}/`),
};

// Checklists API
export const checklistsAPI = {
  getAll: () => apiService.get('/checklist/'),
  getById: (id: number) => apiService.get(`/checklist/${id}/`),
  create: (data: any) => apiService.post('/checklist/', data),
  update: (id: number, data: any) => apiService.put(`/checklist/${id}/`, data),
  delete: (id: number) => apiService.delete(`/checklist/${id}/`),
};

// Tasks API
export const tasksAPI = {
  getAll: () => apiService.get('/tasks/'),
  getById: (id: number) => apiService.get(`/tasks/${id}/`),
  create: (data: any) => apiService.post('/tasks/', data),
  update: (id: number, data: any) => apiService.put(`/tasks/${id}/`, data),
  delete: (id: number) => apiService.delete(`/tasks/${id}/`),
};

// GRN API
export const grnAPI = {
  getAll: () => apiService.get('/grn/'),
  getById: (id: number) => apiService.get(`/grn/${id}/`),
  create: (data: any) => apiService.post('/grn/', data),
  update: (id: number, data: any) => apiService.put(`/grn/${id}/`, data),
  delete: (id: number) => apiService.delete(`/grn/${id}/`),
};

export default apiService;
