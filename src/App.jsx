import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Desktop from './pages/Desktop';
import Admin from './pages/Admin';
import Login from './pages/Login'; // Import Login
import Header from './components/Header';

function App() {
  return (
    <BrowserRouter>
      <Header/>
      <Routes>
        <Route path="/" element={<Desktop />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/login" element={<Login />} /> {/* Add Route */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;