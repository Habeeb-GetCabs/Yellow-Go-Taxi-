import React from 'react';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/InfoAndLegalPages';

export interface AppProps {
  initialPath?: string;
}

export function App({ initialPath }: AppProps = {}) {
  const requestedPath = initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const normalizedPath = requestedPath.replace(/\\/+$/, '') || '/';
  const adLandingPaths = new Set(['/services/local-taxi', '/services/outstation-drop', '/services/hourly-rental']);
  const isNotFoundDocument = normalizedPath !== '/' && !adLandingPaths.has(normalizedPath);
  return (
    <MainLayout currentPath={isNotFoundDocument ? '/404/' : '/'}>
      {isNotFoundDocument ? (
        <NotFoundPage onNavigate={() => {
          if (typeof window !== 'undefined') window.location.assign('/');
        }} />
      ) : (
        <HomePage onNavigate={() => {
          if (typeof window !== 'undefined') {
            window.history.replaceState({}, '', '/');
            window.scrollTo({ top: 0, behavior: 'auto' });
          }
        }} />
      )}
    </MainLayout>
  );
}

export default App;
