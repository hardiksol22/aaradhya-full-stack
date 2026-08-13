import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Lazy loading views
const GreetingView = lazy(() => import('./views/GreetingView')); // 👈 Naya Add Kiya
const HomeView = lazy(() => import('./views/HomeView'));
const DiscoveryView = lazy(() => import('./views/DiscoveryView'));
const TempleDetailView = lazy(() => import('./views/TempleDetailView'));
const SavedTemplesView = lazy(() => import('./views/SavedTemplesView'));
const AartiView = lazy(() => import('./views/AartiView'));
const AvatarsView = lazy(() => import('./views/AvatarsView'));

// Wrapper for Navbar & Footer so they don't show on the Greeting/Login page
function Layout({ children }) {
  const location = useLocation();
  const isGreetingPage = location.pathname === '/';
  
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 font-sans">
      {!isGreetingPage && <Navbar />} 
      <main className="flex-grow">
        {children}
      </main>
      {!isGreetingPage && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout>
        <Suspense fallback={
          <div className="flex items-center justify-center h-screen bg-gray-900">
            <div className="text-amber-500 text-2xl font-bold flex flex-col items-center gap-4">
              <span className="animate-spin text-5xl">🕉️</span> 
              Awakening the Divine...
            </div>
          </div>
        }>
          <Routes>
            <Route path="/" element={<GreetingView />} />       {/* 👈 Root pe Namaste Page */}
            <Route path="/home" element={<HomeView />} />       {/* 👈 Home page shift ho gaya */}
            <Route path="/temples" element={<DiscoveryView />} />
            <Route path="/temples/:id" element={<TempleDetailView />} />
            <Route path="/saved" element={<SavedTemplesView />} />
            <Route path="/aarti" element={<AartiView />} />
            <Route path="/avatars" element={<AvatarsView />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}