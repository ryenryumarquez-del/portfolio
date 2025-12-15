import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Desktop from './pages/Desktop';
import Admin from './pages/Admin';
import Login from './pages/Login'; // Import Login

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Desktop />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/login" element={<Login />} /> {/* Add Route */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;