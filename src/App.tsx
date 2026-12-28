import React from 'react';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';

export interface AppProps {
  initialPath?: string;
}

export function App() {
  return (
    <MainLayout currentPath="/">
      <HomePage onNavigate={() => {
        if (typeof window !== 'undefined') {
          window.history.replaceState({}, '', '/');
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      }} />
    </MainLayout>
  );
}

export default App;
