import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import PageSkeleton from './components/ui/PageSkeleton';
import './index.css';

const HomePage = lazy(() => import('./pages/HomePage'));
const PlayerPage = lazy(() => import('./pages/PlayerPage'));

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <BrowserRouter>
        <AnimatePresence mode="wait">
          <Routes>
            <Route
              path="/"
              element={
                <Suspense fallback={<PageSkeleton />}>
                  <HomePage />
                </Suspense>
              }
            />
            <Route
              path="/player/:id"
              element={
                <Suspense fallback={<PageSkeleton />}>
                  <PlayerPage />
                </Suspense>
              }
            />
          </Routes>
        </AnimatePresence>
      </BrowserRouter>
    </AppProvider>
  </StrictMode>
);
