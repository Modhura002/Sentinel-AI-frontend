// Mock Authentication Service
// Replace these with actual fetch calls to your FastAPI backend when ready.

const MOCK_DELAY = 800; // ms

export const authService = {
  login: async (email: string, password: string) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === 'test@sentinel.ai' && password === 'password') {
          resolve({ token: 'mock-jwt-token', user: { id: 1, email, name: 'Test User' } });
        } else {
          reject(new Error('Invalid credentials. Use test@sentinel.ai / password'));
        }
      }, MOCK_DELAY);
    });
  },

  register: async (email: string, _password: string, name: string) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ token: 'mock-jwt-token', user: { id: 2, email, name } });
      }, MOCK_DELAY);
    });
  },

  requestPasswordReset: async (_email: string) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: 'Password reset link sent' });
      }, MOCK_DELAY);
    });
  },

  resetPassword: async (_token: string, _newPassword: string) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: 'Password has been reset' });
      }, MOCK_DELAY);
    });
  },

  logout: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, MOCK_DELAY);
    });
  },

  getCurrentUser: async () => {
    // In a real app, this would validate the token in localStorage via a backend endpoint
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const token = localStorage.getItem('sentinel_token');
        if (token) {
          resolve({ id: 1, email: 'test@sentinel.ai', name: 'Test User' });
        } else {
          reject(new Error('Not authenticated'));
        }
      }, 300);
    });
  }
};
