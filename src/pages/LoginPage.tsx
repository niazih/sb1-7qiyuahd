import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { authService } from '../lib/auth';
import { LoginForm } from '../components/LoginForm';
import { LoginCredentials } from '../types';

export const LoginPage: React.FC = () => {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const handleLogin = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    setError(undefined);
    
    try {
      await authService.login(credentials.username, credentials.password);
      setLocation('/admin');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <LoginForm
      onSubmit={handleLogin}
      isLoading={isLoading}
      error={error}
    />
  );
};