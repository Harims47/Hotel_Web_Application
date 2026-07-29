import { simulateDelay } from './delay';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'manager' | 'chef' | 'server';
  avatar?: string;
  restaurantName: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

// Default mock user
export const MOCK_USER: User = {
  id: 'usr_9831',
  name: 'Hari',
  email: 'admin@dineflow.com',
  role: 'owner',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
  restaurantName: 'Sri Annapoorna',
};

// Hardcoded mock credentials
export const DEMO_CREDENTIALS = {
  email: 'admin@dineflow.com',
  password: 'Password123!',
};

/**
 * Simulates authentication requests with API delays and mock validation logic.
 */
export const authApi = {
  async login(email: string, password: string): Promise<AuthResponse> {
    await simulateDelay(1500);

    const sanitizedEmail = email.toLowerCase().trim();
    if (sanitizedEmail === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
      return {
        token: 'mock_jwt_session_token_dineflow_2026',
        user: MOCK_USER,
      };
    }

    throw new Error('Invalid email address or password. Please try again.');
  },

  async forgotPassword(email: string): Promise<{ success: boolean; message: string }> {
    await simulateDelay(1200);

    const sanitizedEmail = email.toLowerCase().trim();
    // Validate if it is a realistic email structure
    if (!sanitizedEmail.includes('@') || sanitizedEmail.length < 5) {
      throw new Error('Please enter a valid email address.');
    }

    return {
      success: true,
      message: 'Password reset link has been sent to your email address.',
    };
  },

  async resetPassword(password: string): Promise<{ success: boolean; message: string }> {
    await simulateDelay(1500);

    if (password.length < 8) {
      throw new Error('Password must be at least 8 characters long.');
    }

    return {
      success: true,
      message: 'Password has been reset successfully. Please log in with your new password.',
    };
  }
};
