import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Route, Switch } from 'wouter';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { HomePage } from './pages/HomePage';
import { AdminPage } from './pages/AdminPage';
import { LoginPage } from './pages/LoginPage';
import { NotFoundPage } from './pages/NotFoundPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Switch>
        <Route path="/login" component={LoginPage} />
        <Route path="/" nest>
          <Layout>
            <Switch>
              <Route path="/" component={HomePage} />
              <Route path="/admin">
                <ProtectedRoute>
                  <AdminPage />
                </ProtectedRoute>
              </Route>
              <Route component={NotFoundPage} />
            </Switch>
          </Layout>
        </Route>
      </Switch>
    </QueryClientProvider>
  );
}

export default App;