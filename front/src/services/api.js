const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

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
}

export default new ApiService();