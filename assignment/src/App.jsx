import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Registration from './components/Registration';
import Login from './components/Login';

export default function App(){
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/register" element={<Registration/>} />
        <Route path="/login" element={<Login/>} />
      </Routes>
    </div>
  );
}
