import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../AuthContext.jsx';
import './TrainerDashboard.css';

const Dashboard = () => {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const [dashboardData] = useState({
        firstName: 'Tomasz',
        stats: {
            clients: { value: 24, change: 3 },
            trainingsThisMonth: { value: 82, change: 12 },
            totalWeightLoss: { value: 45, change: 7.5 },
            activeClients: { current: 19, total: 24 }
        },
        upcomingSessions: [
            {
                id: 1,
                clientName: 'Anna Kowalska',
                workout: 'Trening siłowy - 18:00',
                status: 'Jutro'
            },
            {
                id: 2,
                clientName: 'Jan Nowak',
                workout: 'Trening FBW - 19:00',
                status: 'Jutro'
            },
            {
                id: 3,
                clientName: 'Piotr Zieliński',
                workout: 'Trening cardio - 19:45',
                status: 'Jutro'
            }
        ],
        inactiveTraining: [
            {
                id: 1,
                name: 'Katarzyna Lewandowska',
                info: 'Ostatni trening: 12 dni temu',
                initial: 'KL',
                color: '#ef4444'
            },
            {
                id: 2,
                name: 'Marek Wojciechowski',
                info: 'Ostatni trening: 9 dni temu',
                initial: 'MW',
                color: '#ef4444'
            },
            {
                id: 3,
                name: 'Adam Szymański',
                info: 'Ostatni trening: 8 dni temu',
                initial: 'AS',
                color: '#ef4444'
            }
        ],
        inactiveMeasurements: [
            {
                id: 1,
                name: 'Ewa Kamińska',
                info: 'Ostatni pomiar: 18 dni temu',
                initial: 'EK',
                color: '#f59e0b'
            },
            {
                id: 2,
                name: 'Tomasz Wiśniewski',
                info: 'Ostatni pomiar: 16 dni temu',
                initial: 'TW',
                color: '#f59e0b'
            },
            {
                id: 3,
                name: 'Magdalena Kowal',
                info: 'Ostatni pomiar: 15 dni temu',
                initial: 'MK',
                color: '#f59e0b'
            }
        ]
    });

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
            <div className="dashboard-layout">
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
                        <a href="#" className="nav-item">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M10 10C12.7614 10 15 7.76142 15 5C15 2.23858 12.7614 0 10 0C7.23858 0 5 2.23858 5 5C5 7.76142 7.23858 10 10 10Z" fill="currentColor"/>
                                <path d="M10 12.5C5.58172 12.5 2 14.7386 2 17.5V20H18V17.5C18 14.7386 14.4183 12.5 10 12.5Z" fill="currentColor"/>
                            </svg>
                            <span>Użytkownicy</span>
                        </a>

                        <a href="#" className="nav-item">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M10 2C10.5523 2 11 2.44772 11 3V9H17C17.5523 9 18 9.44772 18 10C18 10.5523 17.5523 11 17 11H11V17C11 17.5523 10.5523 18 10 18C9.44772 18 9 17.5523 9 17V11H3C2.44772 11 2 10.5523 2 10C2 9.44772 2.44772 9 3 9H9V3C9 2.44772 9.44772 2 10 2Z" fill="currentColor"/>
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
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <circle cx="10" cy="10" r="8" fill="currentColor"/>
                                <path d="M7 10L9 12L13 8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            <span>Doradca AI</span>
                        </a>
                    </nav>

                    <div className="sidebar-footer">
                        <a href="#" className="nav-item">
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

                <main className="trainer-main">
                    <div className="trainer-header">
                        <div>
                            <h1>Witaj, {dashboardData.firstName}! 💪</h1>
                            <p>Panel trenera - zarządzaj swoimi podopiecznymi</p>
                        </div>
                    </div>

                    <div className="trainer-content">
                        <div className="trainer-stats-grid">
                            <div className="trainer-stat-card">
                                <div className="trainer-stat-icon purple">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                                        <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </div>
                                <div className="trainer-stat-content">
                                    <p className="trainer-stat-label">Podopieczni</p>
                                    <h3 className="trainer-stat-value">{dashboardData.stats.clients.value}</h3>
                                    <span className="trainer-stat-change positive">+{dashboardData.stats.clients.change} w tym miesiącu</span>
                                </div>
                            </div>

                            <div className="trainer-stat-card">
                                <div className="trainer-stat-icon green">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M12 3L3 7L12 11L21 7L12 3Z" fill="currentColor"/>
                                        <path d="M3 16L12 20L21 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        <path d="M3 11L12 15L21 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </div>
                                <div className="trainer-stat-content">
                                    <p className="trainer-stat-label">Treningi w październiku</p>
                                    <h3 className="trainer-stat-value">{dashboardData.stats.trainingsThisMonth.value}</h3>
                                    <span className="trainer-stat-change positive">+{dashboardData.stats.trainingsThisMonth.change} od zeszłego</span>
                                </div>
                            </div>

                            <div className="trainer-stat-card">
                                <div className="trainer-stat-icon blue">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </div>
                                <div className="trainer-stat-content">
                                    <p className="trainer-stat-label">Łączny zrzucony wagi</p>
                                    <h3 className="trainer-stat-value">{dashboardData.stats.totalWeightLoss.value} kg</h3>
                                    <span className="trainer-stat-change positive">+{dashboardData.stats.totalWeightLoss.change} w tym miesiącu</span>
                                </div>
                            </div>

                            <div className="trainer-stat-card">
                                <div className="trainer-stat-icon orange">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor"/>
                                    </svg>
                                </div>
                                <div className="trainer-stat-content">
                                    <p className="trainer-stat-label">Aktywni regularnie</p>
                                    <h3 className="trainer-stat-value">{dashboardData.stats.activeClients.current}/{dashboardData.stats.activeClients.total}</h3>
                                    <span className="trainer-stat-change neutral">79% aktywności</span>
                                </div>
                            </div>
                        </div>

                        <section className="trainer-sessions-section">
                            <h2>Nadchodzące sesje</h2>
                            <div className="trainer-sessions-list">
                                {dashboardData.upcomingSessions.map(session => (
                                        <div key={session.id} className="trainer-session-card">
                                            <div className="trainer-session-info">
                                                <h4>{session.clientName}</h4>
                                                <p>{session.workout}</p>
                                            </div>
                                            <div className="trainer-session-actions">
                                                <a href="#" className="trainer-link">Zobacz plan</a>
                                                <span className="trainer-badge">{session.status}</span>
                                            </div>
                                        </div>
                                ))}
                            </div>
                        </section>

                        <div className="trainer-alerts-grid">
                            <section className="trainer-alert-section red">
                                <div className="trainer-alert-header">
                                    <h2>Brak treningu (7+ dni)</h2>
                                    <span className="trainer-alert-icon">⚠️</span>
                                </div>
                                <div className="trainer-alert-list">
                                    {dashboardData.inactiveTraining.map(client => (
                                            <div key={client.id} className="trainer-alert-card">
                                                <div className="trainer-avatar" style={{ background: client.color }}>
                                                    {client.initial}
                                                </div>
                                                <div className="trainer-alert-info">
                                                    <h4>{client.name}</h4>
                                                    <p>{client.info}</p>
                                                </div>
                                            </div>
                                    ))}
                                </div>
                            </section>

                            <section className="trainer-alert-section yellow">
                                <div className="trainer-alert-header">
                                    <h2>Brak pomiaru (14+ dni)</h2>
                                    <span className="trainer-alert-icon">⚡</span>
                                </div>
                                <div className="trainer-alert-list">
                                    {dashboardData.inactiveMeasurements.map(client => (
                                            <div key={client.id} className="trainer-alert-card">
                                                <div className="trainer-avatar" style={{ background: client.color }}>
                                                    {client.initial}
                                                </div>
                                                <div className="trainer-alert-info">
                                                    <h4>{client.name}</h4>
                                                    <p>{client.info}</p>
                                                </div>
                                            </div>
                                    ))}
                                </div>
                            </section>
                        </div>
                    </div>
                </main>
            </div>
    );
};

export default Dashboard;