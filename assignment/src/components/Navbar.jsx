import React from 'react';
import { NavLink } from 'react-router-dom';

export default function NavBar(){
  return (
    <nav className="nav">
      <div style={{fontWeight:800}}>Assignment</div>
      <div style={{flex:1}} />
      <NavLink to="/" end style={({isActive}) => ({opacity:isActive?1:0.7})}>Home</NavLink>
      <NavLink to="/register" style={({isActive}) => ({opacity:isActive?1:0.7})}>Register</NavLink>
      <NavLink to="/login" style={({isActive}) => ({opacity:isActive?1:0.7})}>Login</NavLink>
    </nav>
  );
}