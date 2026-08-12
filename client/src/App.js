import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Cursor    from './components/shared/Cursor';
import Navbar    from './components/shared/Navbar';
import Home      from './pages/Home';
import Register  from './pages/Register';
import Login     from './pages/Login';
import Dashboard from './pages/Dashboard';
import Builder   from './pages/Builder';
import Preview   from './pages/Preview';
import Templates from './pages/Templates';
import PublicPortfolio from './pages/PublicPortfolio';
import './styles/global.css';

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

const PublicOnlyRoute = ({ children }) => {
  const { user } = useAuth();
  return !user ? children : <Navigate to="/dashboard" replace />;
};

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <Cursor />
      <Navbar />
      <Routes>
        <Route path="/"           element={<Home />} />
        <Route path="/templates"  element={<Templates />} />
        <Route path="/portfolio/:slug" element={<PublicPortfolio />} />

        <Route path="/login"    element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
        <Route path="/register" element={<PublicOnlyRoute><Register /></PublicOnlyRoute>} />

        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/builder"   element={<PrivateRoute><Builder /></PrivateRoute>} />
        <Route path="/preview/:slug?" element={<PrivateRoute><Preview /></PrivateRoute>} />

        <Route path="*" element={
          <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
            <div style={{ fontFamily: "'Bebas Neue'", fontSize: '6rem', color: '#c7ff00', lineHeight: 1 }}>404</div>
            <p style={{ color: '#94a3b8' }}>Page not found.</p>
            <a href="/" style={{ color: '#c7ff00', fontFamily: 'monospace' }}>← Go Home</a>
          </div>
        } />
      </Routes>
    </AuthProvider>
  </BrowserRouter>
);

export default App;
