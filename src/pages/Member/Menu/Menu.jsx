import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../../AuthContext.jsx';

const Menu = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const isActive = (path) => {
        return location.pathname === path;
    };

    return (
            <aside className="sidebar">
                <div className="sidebar-header">
                    <div className="logo">
                        <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
                            <rect width="40" height="40" rx="8" fill="#6366F1"/>
                            <path d="M15 20L18 23L25 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                    <span className="app-title">StrongerMe</span>
                </div>

                <nav className="sidebar-nav">
                    <a
                            href="#"
                            className={`nav-item ${isActive('/profiles') ? 'active' : ''}`}
                            onClick={(e) => { e.preventDefault(); navigate('/profiles'); }}
                    >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M10 10C12.7614 10 15 7.76142 15 5C15 2.23858 12.7614 0 10 0C7.23858 0 5 2.23858 5 5C5 7.76142 7.23858 10 10 10Z" fill="currentColor"/>
                            <path d="M10 12.5C5.58172 12.5 2 14.7386 2 17.5V20H18V17.5C18 14.7386 14.4183 12.5 10 12.5Z" fill="currentColor"/>
                        </svg>
                        <span>Użytkownicy</span>
                    </a>

                    <a href="#" className="nav-item">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M10 2C11.1046 2 12 2.89543 12 4V6H14C15.1046 6 16 6.89543 16 8V16C16 17.1046 15.1046 18 14 18H6C4.89543 18 4 17.1046 4 16V8C4 6.89543 4.89543 6 6 6H8V4C8 2.89543 8.89543 2 10 2Z" fill="currentColor"/>
                        </svg>
                        <span>Trenerzy</span>
                    </a>

                    <a
                            href="#"
                            className={`nav-item ${isActive('/measurements') ? 'active' : ''}`}
                            onClick={(e) => { e.preventDefault(); navigate('/measurements'); }}
                    >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M10 2C10.5523 2 11 2.44772 11 3V9H17C17.5523 9 18 9.44772 18 10C18 10.5523 17.5523 11 17 11H11V17C11 17.5523 10.5523 18 10 18C9.44772 18 9 17.5523 9 17V11H3C2.44772 11 2 10.5523 2 10C2 9.44772 2.44772 9 3 9H9V3C9 2.44772 9.44772 2 10 2Z" fill="currentColor"/>
                            <path d="M10 4L7 7M10 4L13 7M10 16L7 13M10 16L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span>Pomiary</span>
                    </a>

                    <a href="#" className="nav-item">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <rect x="3" y="3" width="14" height="14" rx="2" fill="currentColor"/>
                            <rect x="6" y="6" width="3" height="3" fill="white"/>
                            <rect x="6" y="11" width="3" height="3" fill="white"/>
                            <rect x="11" y="6" width="3" height="3" fill="white"/>
                        </svg>
                        <span>Sesje treningowe</span>
                    </a>

                    <a href="#" className="nav-item">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M4 4C4 2.89543 4.89543 2 6 2H10L14 6V16C14 17.1046 13.1046 18 12 18H6C4.89543 18 4 17.1046 4 16V4Z" fill="currentColor"/>
                            <path d="M10 2V6H14" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span>Plany treningowe</span>
                    </a>

                    <a href="#" className="nav-item">
                        <div className="notification-badge">1</div>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M10 2C8.9 2 8 2.9 8 4V5.5C5.5 6.3 4 8.5 4 11V15L2 17V18H18V17L16 15V11C16 8.5 14.5 6.3 12 5.5V4C12 2.9 11.1 2 10 2Z" fill="currentColor"/>
                            <path d="M9 18C9 18.5304 9.21071 19.0391 9.58579 19.4142C9.96086 19.7893 10.4696 20 11 20C11.5304 20 12.0391 19.7893 12.4142 19.4142C12.7893 19.0391 13 18.5304 13 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                        </svg>
                        <span>Powiadomienia</span>
                    </a>

                    <a href="#" className="nav-item">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <circle cx="10" cy="10" r="8" fill="currentColor"/>
                            <path d="M7 10L9 12L13 8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span>Doradca AI</span>
                    </a>
                </nav>

                <div className="sidebar-footer">
                    <a
                            href="#"
                            className={`nav-item ${isActive('/profile') ? 'active' : ''}`}
                            onClick={(e) => { e.preventDefault(); navigate('/profile'); }}
                    >
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M10 10C12.7614 10 15 7.76142 15 5C15 2.23858 12.7614 0 10 0C7.23858 0 5 2.23858 5 5C5 7.76142 7.23858 10 10 10Z" fill="currentColor"/>
                            <path d="M10 12.5C5.58172 12.5 2 14.7386 2 17.5V20H18V17.5C18 14.7386 14.4183 12.5 10 12.5Z" fill="currentColor"/>
                        </svg>
                        <span>Profil</span>
                    </a>
                    <a href="#" className="nav-item" onClick={(e) => { e.preventDefault(); handleLogout(); }}>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M13 2L17 6M17 6L13 10M17 6H7M7 18H3C2.44772 18 2 17.5523 2 17V13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span>Wyloguj</span>
                    </a>
                </div>
            </aside>
    );
};

export default Menu;