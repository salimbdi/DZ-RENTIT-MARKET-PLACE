import axios from 'axios';

// Get the API base URL from environment or use default
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Define common API response type
export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
}

// Helper to get full URL for uploaded files (profile pictures, item images, etc.)
export const getUploadUrl = (path: string | undefined | null): string => {
  if (!path) return '/placeholder-user.jpg';
  // If it's already an absolute URL, return as is
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  // If it's a relative path from uploads, prepend the server base URL
  const serverBaseUrl = API_BASE_URL.replace('/api', '');
  return `${serverBaseUrl}${path}`;
};

// Create axios instance with defaults
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Enable sending cookies with requests
});

// Add request interceptor to include token in headers if available
api.interceptors.request.use(
  (config: any) => {
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle common error cases
api.interceptors.response.use(
  (response: any): any => {
    // Any status code that lies within the range of 2xx causes this function to trigger
    return response.data;
  },
  (error) => {
    // Any status codes that falls outside the range of 2xx causes this function to trigger
    if (error.response?.status === 401) {
      // Token might be expired, redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;

// Export individual API endpoints for better organization
export const authAPI = {
  signup: (userData: { email: string; password: string; firstName: string; lastName: string; phoneNumber?: string }) =>
    api.post('/auth/signup', userData),

  login: (credentials: { email: string; password: string }) =>
    api.post('/auth/login', credentials),

  verifyEmail: (data: { email: string; code: string }) =>
    api.post('/auth/verify-email', data),

  resendVerification: (email: string) =>
    api.post('/auth/resend-code', { email }),

  getProfile: () =>
    api.get('/auth/profile'),
};

export const userAPI = {
  getProfile: () => api.get('/auth/me'),
  getUserById: (id: string) => api.get(`/auth/users/${id}`),
  updateProfile: (data: any) => api.put('/auth/update-profile', data),
  updateProfilePicture: (file: File) => {
    const formData = new FormData();
    formData.append('profilePicture', file);
    return api.put('/auth/update-profile-picture', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

export const itemAPI = {
  getItems: (params?: any) => api.get('/items', { params }),
  getItemById: (id: string) => api.get(`/items/${id}`),
  createItem: (itemData: any) => {
    // Check if itemData is FormData (for file uploads) or regular object
    if (itemData instanceof FormData) {
      return api.post('/items', itemData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
    }
    return api.post('/items', itemData);
  },
  updateItem: (id: string, itemData: any) => {
    // Check if itemData is FormData (for file uploads) or regular object
    if (itemData instanceof FormData) {
      return api.put(`/items/${id}`, itemData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
    }
    return api.put(`/items/${id}`, itemData);
  },
  deleteItem: (id: string) => api.delete(`/items/${id}`),
  getMyItems: () => api.get('/items/my-items'),
  getItemAvailability: (id: string) => api.get(`/items/${id}/availability`),
  blockItemDates: (id: string, dates: { startDate: string; endDate: string; reason?: string }) =>
    api.post(`/items/${id}/block-dates`, dates),
  unblockItemDates: (id: string, dates: { startDate: string; endDate: string }) =>
    api.post(`/items/${id}/unblock-dates`, dates),
};

export const categoryAPI = {
  getCategories: () => api.get('/categories'),
  getFlatCategories: () => api.get('/categories/flat'),
};

export const reservationAPI = {
  createReservation: (reservationData: any) => api.post('/items/reservations', reservationData),
  getMyReservationRequests: () => api.get('/items/reservations/my-requests'),
  getMyReservations: () => api.get('/items/reservations/my-reservations'),
  approveReservation: (reservationId: string) => api.put(`/items/reservations/${reservationId}/approve`),
  rejectReservation: (reservationId: string) => api.put(`/items/reservations/${reservationId}/reject`),
  cancelReservation: (reservationId: string) => api.put(`/items/reservations/${reservationId}/cancel`),
  completeReservation: (reservationId: string) => api.put(`/items/reservations/${reservationId}/complete`),
};

export const reviewAPI = {
  getItemReviews: (itemId: string) => api.get(`/reviews/item/${itemId}`),
  getUserReviews: (userId: string) => api.get(`/reviews/user/${userId}`),
  createItemReview: (reviewData: { itemId: string; rating: number; comment?: string }) =>
    api.post('/reviews', reviewData),
  getMyReviews: () => api.get('/reviews/my-reviews'),
};

export const apiEndpoints = {
  AUTH: {
    SIGNUP: '/auth/signup',
    LOGIN: '/auth/login',
    VERIFY_EMAIL: '/auth/verify-email',
    RESEND_CODE: '/auth/resend-code',
    PROFILE: '/auth/profile',
  },
  ITEMS: {
    LIST: '/items',
    MY_ITEMS: '/items/my-items',
    DETAIL: (id: string) => `/items/${id}`,
    AVAILABILITY: (id: string) => `/items/${id}/availability`,
    BLOCK_DATES: (id: string) => `/items/${id}/block-dates`,
    UNBLOCK_DATES: (id: string) => `/items/${id}/unblock-dates`,
  },
  CATEGORIES: {
    LIST: '/categories',
    FLAT: '/categories/flat',
  },
  RESERVATIONS: {
    CREATE: '/items/reservations',
    MY_REQUESTS: '/items/reservations/my-requests',
    MY_RESERVATIONS: '/items/reservations/my-reservations',
    APPROVE: (id: string) => `/items/reservations/${id}/approve`,
    REJECT: (id: string) => `/items/reservations/${id}/reject`,
    CANCEL: (id: string) => `/items/reservations/${id}/cancel`,
  },
  NOTIFICATIONS: {
    LIST: '/notifications',
    MARK_READ: (id: string) => `/notifications/${id}/read`,
    MARK_ALL_READ: '/notifications/read-all',
  },
  MESSAGES: {
    CONVERSATIONS: '/messages/conversations',
    DETAIL: (reservationId: string) => `/messages/${reservationId}`,
    SEND: '/messages',
  },
};

export const notificationAPI = {
  getNotifications: () => api.get(apiEndpoints.NOTIFICATIONS.LIST),
  markAsRead: (id: string) => api.put(apiEndpoints.NOTIFICATIONS.MARK_READ(id)),
  markAllAsRead: () => api.put(apiEndpoints.NOTIFICATIONS.MARK_ALL_READ),
};

export const messageAPI = {
  getConversations: () => api.get(apiEndpoints.MESSAGES.CONVERSATIONS),
  getMessages: (reservationId: string) => api.get(apiEndpoints.MESSAGES.DETAIL(reservationId)),
  sendMessage: (messageData: { reservationId: string, receiverId: string, content: string }) => api.post(apiEndpoints.MESSAGES.SEND, messageData),
};

export const adminAPI = {
  // Stats
  getPlatformStats: () => api.get('/admin/stats'),

  // User management
  getAllUsers: (params?: any) => api.get('/admin/users', { params }),
  getUserById: (id: string) => api.get(`/admin/users/${id}`),
  toggleUserSuspend: (id: string) => api.put(`/admin/users/${id}/toggle-suspend`),
  verifyUser: (id: string) => api.put(`/admin/users/${id}/verify`),
  updateUserRole: (id: string, role: string) => api.put(`/admin/users/${id}/role`, { role }),

  // Item management
  getAllItems: (params?: any) => api.get('/admin/items', { params }),
  getItemById: (id: string) => api.get(`/admin/items/${id}`),
  approveItem: (id: string) => api.put(`/admin/items/${id}/approve`),
  rejectItem: (id: string) => api.put(`/admin/items/${id}/reject`),
  toggleItemApproval: (id: string) => api.put(`/admin/items/${id}/toggle-approval`),
  deleteItem: (id: string) => api.delete(`/admin/items/${id}`),

  // Rental management
  getAllRentals: (params?: any) => api.get('/admin/rentals', { params }),
  getAllReservations: (params?: any) => api.get('/admin/rentals', { params }), // Alias for getAllRentals
  getRentalById: (id: string) => api.get(`/admin/rentals/${id}`),

  // Reports management
  getAllReports: (params?: any) => api.get('/admin/reports', { params }),
  getReportById: (id: string) => api.get(`/admin/reports/${id}`),
  resolveReport: (id: string) => api.put(`/admin/reports/${id}/resolve`),
  rejectReport: (id: string) => api.put(`/admin/reports/${id}/reject`),

  // Verifications management
  getVerifications: () => api.get('/admin/verifications'),
  approveVerification: (id: string) => api.put(`/admin/verifications/${id}/approve`),
  rejectVerification: (id: string) => api.put(`/admin/verifications/${id}/reject`),

  // Analytics
  getAnalytics: () => api.get('/admin/analytics'),

  // Settings
  getPlatformSettings: () => api.get('/admin/settings'),
  updatePlatformSettings: (settings: any) => api.put('/admin/settings', settings),
};

export const apiAdminEndpoints = {
  STATS: '/admin/stats',
  USERS: {
    LIST: '/admin/users',
    DETAIL: (id: string) => `/admin/users/${id}`,
    TOGGLE_SUSPEND: (id: string) => `/admin/users/${id}/toggle-suspend`,
    VERIFY: (id: string) => `/admin/users/${id}/verify`,
    UPDATE_ROLE: (id: string) => `/admin/users/${id}/role`,
  },
  ITEMS: {
    LIST: '/admin/items',
    DETAIL: (id: string) => `/admin/items/${id}`,
    APPROVE: (id: string) => `/admin/items/${id}/approve`,
    REJECT: (id: string) => `/admin/items/${id}/reject`,
    TOGGLE_APPROVAL: (id: string) => `/admin/items/${id}/toggle-approval`,
  },
  RENTALS: {
    LIST: '/admin/rentals',
    DETAIL: (id: string) => `/admin/rentals/${id}`,
  },
  REPORTS: {
    LIST: '/admin/reports',
    DETAIL: (id: string) => `/admin/reports/${id}`,
    RESOLVE: (id: string) => `/admin/reports/${id}/resolve`,
    REJECT: (id: string) => `/admin/reports/${id}/reject`,
  },
  VERIFICATIONS: {
    LIST: '/admin/verifications',
    APPROVE: (id: string) => `/admin/verifications/${id}/approve`,
    REJECT: (id: string) => `/admin/verifications/${id}/reject`,
  },
  ANALYTICS: '/admin/analytics',
  SETTINGS: {
    GET: '/admin/settings',
    UPDATE: '/admin/settings',
  },
};