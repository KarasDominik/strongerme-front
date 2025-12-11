import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import MemberMenu from '../Menu/Menu.jsx';
import './Dashboard.css';

const Dashboard = () => {
    const [dashboardData] = useState({
        firstName: 'Jan',
        weightData: [
            { date: '10 Lip', weight: 95 },
            { date: '20 Lip', weight: 93 },
            { date: '1 Sie', weight: 91 },
            { date: '10 Sie', weight: 90 },
            { date: '20 Sie', weight: 88 },
            { date: '1 Wrz', weight: 86 },
            { date: '10 Wrz', weight: 84 },
            { date: '20 Wrz', weight: 82 },
            { date: '1 Paź', weight: 80 },
            { date: '5 Paź', weight: 79 }
        ],
        weightChange: -4.5,
        lastTraining: 2,
        trainingsThisMonth: { current: 12, goal: 16 },
        currentStreak: 4,
        measurements: {
            ramie: { value: 38, change: 1.5 },
            klatka: { value: 102, change: 2 },
            talia: { value: 85, change: -1 },
            biodra: { value: 95, change: 0 },
            udo: { value: 58, change: 1 },
            lydka: { value: 39, change: 0.5 }
        },
        upcomingSessions: [
            {
                id: 1,
                name: 'Trening siłowy - FBW',
                date: 'Jutro, 10 października o 18:00'
            }
        ]
    });

    const [selectedPeriod, setSelectedPeriod] = useState('1M');

    return (
            <div className="dashboard-layout">
                <MemberMenu />

                <main className="dashboard-main">
                    <div className="dashboard-header">
                        <div>
                            <h1>Witaj, {dashboardData.firstName}! 👋</h1>
                            <p>Co podsumowanie Twoich postępów</p>
                        </div>
                    </div>

                    <div className="dashboard-content">
                        <section className="chart-section">
                            <div className="section-header">
                                <div>
                                    <h2>Postępy wagi</h2>
                                    <p className="section-subtitle">Monitoruj swoją wagę w czasie</p>
                                </div>
                                <div className="chart-controls">
                                    <span className="weight-change">{dashboardData.weightChange > 0 ? '📈' : '📉'} {Math.abs(dashboardData.weightChange)} kg</span>
                                    <div className="period-filters">
                                        <button className={selectedPeriod === '1M' ? 'active' : ''} onClick={() => setSelectedPeriod('1M')}>1M</button>
                                        <button className={selectedPeriod === '3M' ? 'active' : ''} onClick={() => setSelectedPeriod('3M')}>3M</button>
                                        <button className={selectedPeriod === '6M' ? 'active' : ''} onClick={() => setSelectedPeriod('6M')}>6M</button>
                                        <button className={selectedPeriod === '1R' ? 'active' : ''} onClick={() => setSelectedPeriod('1R')}>1R</button>
                                    </div>
                                </div>
                            </div>
                            <ResponsiveContainer width="100%" height={280}>
                                <LineChart data={dashboardData.weightData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                    <XAxis dataKey="date" stroke="#6b7280" style={{ fontSize: '0.75rem' }} />
                                    <YAxis stroke="#6b7280" style={{ fontSize: '0.75rem' }} domain={['dataMin - 5', 'dataMax + 5']} />
                                    <Tooltip />
                                    <Line type="monotone" dataKey="weight" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1', r: 4 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </section>

                        <div className="stats-grid">
                            <div className="stat-card">
                                <div className="stat-icon green">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M12 3L3 7L12 11L21 7L12 3Z" fill="currentColor"/>
                                        <path d="M3 16L12 20L21 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        <path d="M3 11L12 15L21 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </div>
                                <div className="stat-content">
                                    <p className="stat-label">Ostatni trening</p>
                                    <h3 className="stat-value">{dashboardData.lastTraining} dni</h3>
                                    <span className="stat-subtext">temu</span>
                                </div>
                            </div>

                            <div className="stat-card">
                                <div className="stat-icon blue">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <rect x="3" y="4" width="18" height="18" rx="2" fill="currentColor"/>
                                        <path d="M3 10H21" stroke="white" strokeWidth="2"/>
                                        <path d="M8 2V6M16 2V6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                                    </svg>
                                </div>
                                <div className="stat-content">
                                    <p className="stat-label">Treningi w październiku</p>
                                    <h3 className="stat-value">{dashboardData.trainingsThisMonth.current}/{dashboardData.trainingsThisMonth.goal}</h3>
                                    <span className="stat-subtext">Cel: {dashboardData.trainingsThisMonth.goal}</span>
                                </div>
                            </div>

                            <div className="stat-card">
                                <div className="stat-icon purple">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="currentColor"/>
                                    </svg>
                                </div>
                                <div className="stat-content">
                                    <p className="stat-label">Obecna seria</p>
                                    <h3 className="stat-value">{dashboardData.currentStreak} dni</h3>
                                    <span className="stat-subtext">temu</span>
                                </div>
                            </div>
                        </div>

                        <section className="measurements-section">
                            <div className="section-header">
                                <div>
                                    <h2>Postępy w obwodach</h2>
                                    <p className="section-subtitle">Porównanie z ostatnim miesiącem</p>
                                </div>
                                <button className="add-btn">Dodaj pomiar</button>
                            </div>
                            <div className="measurements-grid">
                                {Object.entries(dashboardData.measurements).map(([key, data]) => (
                                        <div key={key} className="measurement-card">
                                            <p className="measurement-label">{key.charAt(0).toUpperCase() + key.slice(1)}</p>
                                            <h3 className="measurement-value">{data.value}</h3>
                                            <span className={`measurement-change ${data.change < 0 ? 'negative' : 'positive'}`}>
                                        {data.change > 0 ? '+' : ''}{data.change}
                                    </span>
                                        </div>
                                ))}
                            </div>
                        </section>

                        <section className="sessions-section">
                            <h2>Nadchodzące sesje</h2>
                            <div className="sessions-list">
                                {dashboardData.upcomingSessions.map(session => (
                                        <div key={session.id} className="session-card">
                                            <div className="session-icon">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                    <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="2"/>
                                                </svg>
                                            </div>
                                            <div className="session-content">
                                                <h4>{session.name}</h4>
                                                <p>{session.date}</p>
                                            </div>
                                            <button className="session-btn">Zobacz</button>
                                        </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </main>
            </div>
    );
};

export default Dashboard;