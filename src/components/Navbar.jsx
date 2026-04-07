import React from 'react';
import { Layers, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import './Navbar.css';

const Navbar = ({ openAuthModal }) => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <div className="navbar-logo">
          <Layers className="logo-icon" />
          <span className="logo-text">InternTrack</span>
        </div>
        <div className="navbar-links">
          <a href="#track">Track Internship</a>
          <a href="#features">Features</a>
          <a href="#explore">Explore Jobs</a>
          <a href="#analytics">Analytics</a>
        </div>
        <div className="navbar-auth">
          {user ? (
            <div className="user-profile">
              <div className="user-info">
                <User className="user-icon" size={20} />
                <span className="user-name">{user.name}</span>
                <span className="user-id">ID: {user.id}</span>
              </div>
              <button className="btn-outline btn-sm" onClick={logout}>
                <LogOut size={16} />
                Logout
              </button>
            </div>
          ) : (
            <>
              <button className="btn-outline btn-sm" onClick={() => openAuthModal('login')}>Log In</button>
              <button className="btn-primary btn-sm" onClick={() => openAuthModal('signup')}>Sign Up</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
