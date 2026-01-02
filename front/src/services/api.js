const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5050';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Get auth token from localStorage
  getToken() {
    return localStorage.getItem('token');
  }

  // Save token to localStorage
  setToken(token) {
    localStorage.setItem('token', token);
  }

  // Remove token
  removeToken() {
    localStorage.removeItem('token');
  }

  // Generic fetch method with error handling
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = this.getToken();

    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        const error = new Error(data.message || 'Request failed');
        error.response = data;
        error.status = response.status;
        throw error;
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      // If it's already our custom error, rethrow it
      if (error.response) {
        throw error;
      }
      // Otherwise wrap it
      const wrappedError = new Error(error.message || 'Network error');
      wrappedError.originalError = error;
      throw wrappedError;
    }
  }

  // Auth endpoints
  async signup(userData) {
    return this.request('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(email, password) {
    const response = await this.request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    if (response.success && response.data.token) {
      this.setToken(response.data.token);
    }
    
    return response;
  }

  async verifyEmail(email, code) {
    const response = await this.request('/api/auth/verify-email', {
      method: 'POST',
      body: JSON.stringify({ email, code }),
    });
    
    if (response.success && response.data.token) {
      this.setToken(response.data.token);
    }
    
    return response;
  }

  async resendVerificationCode(email) {
    return this.request('/api/auth/resend-code', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async getProfile() {
    return this.request('/api/auth/profile', {
      method: 'GET',
    });
  }

  logout() {
    this.removeToken();
  }

  // Chat endpoints
  async getUserConversations() {
    return this.request('/api/chat/conversations', {
      method: 'GET',
    });
  }

  async getOrCreateConversation(participant2Id, rentalId, productId) {
    return this.request('/api/chat/conversations', {
      method: 'POST',
      body: JSON.stringify({ participant2Id, rentalId, productId }),
    });
  }

  async getMessages(conversationId) {
    return this.request(`/api/chat/conversations/${conversationId}/messages`, {
      method: 'GET',
    });
  }

  async getOrCreateConversationByProduct(productId) {
    return this.request(`/api/chat/product/${productId}/conversation`, {
      method: 'GET',
    });
  }

  async googleAuth(token) {
    const response = await this.request('/api/auth/google', {
      method: 'POST',
      body: JSON.stringify({ token }),
    });
    
    if (response.success && response.data.token) {
      this.setToken(response.data.token);
    }
    
    return response;
  }

  // Product endpoints
  async getCategories() {
    return this.request('/api/products/categories', {
      method: 'GET',
    });
  }

  async getProducts(filters = {}) {
    const params = new URLSearchParams();
    if (filters.category_id) params.append('category_id', filters.category_id);
    if (filters.owner_id) params.append('owner_id', filters.owner_id);
    if (filters.status) params.append('status', filters.status);
    
    return this.request(`/api/products?${params.toString()}`, {
      method: 'GET',
    });
  }

  async getMyProducts() {
    return this.request('/api/products/my-items', {
      method: 'GET',
    });
  }
  
  async getProductById(id) {
    return this.request(`/api/products/${id}`, {
      method: 'GET',
    });
  }
  
  async createProduct(productData) {
    return this.request('/api/products', {
      method: 'POST',
      body: JSON.stringify(productData),
    });
  }
  
  async updateProduct(id, productData) {
    return this.request(`/api/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(productData),
    });
  }
  
  async deleteProduct(id) {
    return this.request(`/api/products/${id}`, {
      method: 'DELETE',
    });
  }

  // Upload product images (accepts array of base64 strings)
  async uploadImages(images) {
    return this.request('/api/upload/images', {
      method: 'POST',
      body: JSON.stringify({ images }),
    });
  }
  
  // Rental endpoints
  async createRentalRequest(requestData) {
    return this.request('/api/rentals/request', {
      method: 'POST',
      body: JSON.stringify(requestData),
    });
  }
  
  async acceptRentalRequest(rental_id) {
    return this.request('/api/rentals/accept', {
      method: 'POST',
      body: JSON.stringify({ rental_id }),
    });
  }
  
  async rejectRentalRequest(rental_id) {
    return this.request('/api/rentals/reject', {
      method: 'POST',
      body: JSON.stringify({ rental_id }),
    });
  }
  
  async getOwnerRentalRequests(status) {
    const params = status ? `?status=${status}` : '';
    return this.request(`/api/rentals/owner${params}`, {
      method: 'GET',
    });
  }
  
  async getRenterRentals(status) {
    const params = status ? `?status=${status}` : '';
    return this.request(`/api/rentals/renter${params}`, {
      method: 'GET',
    });
  }
  
  async getRentalQRCode(rentalId) {
    return this.request(`/api/rentals/${rentalId}/qr-code`, {
      method: 'GET',
    });
  }
  
  async returnViaQR(rentalId, qrToken) {
    return this.request(`/api/rentals/${rentalId}/return-via-qr`, {
      method: 'POST',
      body: JSON.stringify({ qrToken }),
    });
  }
  
  // Admin endpoints
  async verifyAdminPassword(password) {
    return this.request('/api/admin/verify', {
      method: 'POST',
      body: JSON.stringify({ password }),
    });
  }
  
  async getReturnedProducts(password) {
    return this.request(`/api/admin/returned-products?password=${encodeURIComponent(password)}`, {
      method: 'GET',
    });
  }
  
  async getAuditLogs(password) {
    return this.request(`/api/admin/audit-logs?password=${encodeURIComponent(password)}`, {
      method: 'GET',
    });
  }
  
  async getAllUsers(password) {
    return this.request(`/api/admin/users?password=${encodeURIComponent(password)}`, {
      method: 'GET',
    });
  }

  // Notification endpoints
  async getNotifications(filters = {}) {
    const params = new URLSearchParams();
    if (filters.isRead !== undefined) params.append('isRead', filters.isRead);
    if (filters.type) params.append('type', filters.type);
    
    return this.request(`/api/notifications?${params.toString()}`, {
      method: 'GET',
    });
  }

  async getUnreadNotificationCount() {
    return this.request('/api/notifications/unread/count', {
      method: 'GET',
    });
  }

  async markNotificationAsRead(notificationId) {
    return this.request(`/api/notifications/${notificationId}/read`, {
      method: 'PUT',
    });
  }

  async markAllNotificationsAsRead() {
    return this.request('/api/notifications/read-all', {
      method: 'PUT',
    });
  }

  async deleteNotification(notificationId) {
    return this.request(`/api/notifications/${notificationId}`, {
      method: 'DELETE',
    });
  }
}
export default new ApiService();