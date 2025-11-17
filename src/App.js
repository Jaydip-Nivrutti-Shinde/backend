import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Signup from './landing_page/signup/Signup';
import Dashboard from './components/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Signup />} />
      <Route 
        path="/dashboard/*" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />
      {/* You can add other public or protected routes here */}
    </Routes>
  );
}

export default App;
