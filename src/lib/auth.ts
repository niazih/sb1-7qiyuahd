import { User } from '../types';

const ADMIN_USER: User = {
  id: '1',
  username: 'admin'
};

const ADMIN_PASSWORD = 'admin123';

class AuthService {
  private currentUser: User | null = null;

  async login(username: string, password: string): Promise<User | null> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (username === ADMIN_USER.username && password === ADMIN_PASSWORD) {
      this.currentUser = ADMIN_USER;
      localStorage.setItem('user', JSON.stringify(ADMIN_USER));
      return ADMIN_USER;
    }
    
    throw new Error('Invalid credentials');
  }

  async logout(): Promise<void> {
    this.currentUser = null;
    localStorage.removeItem('user');
  }

  getCurrentUser(): User | null {
    if (this.currentUser) return this.currentUser;
    
    const stored = localStorage.getItem('user');
    if (stored) {
      try {
        this.currentUser = JSON.parse(stored);
        return this.currentUser;
      } catch {
        localStorage.removeItem('user');
      }
    }
    
    return null;
  }

  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  }
}

export const authService = new AuthService();