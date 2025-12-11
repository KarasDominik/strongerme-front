import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../AuthContext.jsx';
import Menu from '../Menu/Menu.jsx';
import './Profiles.css';

const Profiles = () => {
    const navigate = useNavigate();
    const { getToken, logout } = useAuth();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [totalElements, setTotalElements] = useState(0);
    const [pageSize] = useState(20);

    useEffect(() => {
        fetchUsers(currentPage);
    }, [currentPage]);

    const fetchUsers = async (page) => {
        const token = getToken();
        if (!token) {
            navigate('/login');
            return;
        }

        try {
            setLoading(true);
            const response = await fetch(`/api/v1/member/useraccount/profile/page?page=${page}&size=${pageSize}&sort=firstName,asc`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (response.status === 401) {
                logout();
                navigate('/login');
                return;
            }

            if (!response.ok) {
                throw new Error('Nie udało się pobrać użytkowników');
            }

            const data = await response.json();
            setUsers(data.content || []);
            setTotalPages(data.totalPages || 0);
            setTotalElements(data.totalElements || 0);
            setError(null);
        } catch (err) {
            setError(err.message);
            console.error('Error fetching users:', err);
        } finally {
            setLoading(false);
        }
    };

    const calculateAge = (dateOfBirth) => {
        if (!dateOfBirth) return '-';
        const today = new Date();
        const birthDate = new Date(dateOfBirth);
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        return age;
    };

    const formatDate = (dateString) => {
        if (!dateString) return '-';
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}.${month}.${year}`;
    };

    const handlePreviousPage = () => {
        if (currentPage > 0) {
            setCurrentPage(currentPage - 1);
        }
    };

    const handleNextPage = () => {
        if (currentPage < totalPages - 1) {
            setCurrentPage(currentPage + 1);
        }
    };

    const handleUserClick = (userId) => {
        navigate(`/users/${userId}`);
    };

    if (loading) {
        return (
                <div className="dashboard-layout">
                    <Menu />
                    <main className="users-main">
                        <div className="loading-container">
                            <p>Ładowanie użytkowników...</p>
                        </div>
                    </main>
                </div>
        );
    }

    return (
            <div className="dashboard-layout">
                <Menu />

                <main className="users-main">
                    <div className="users-header">
                        <div>
                            <h1>Użytkownicy</h1>
                            <p>Lista wszystkich użytkowników aplikacji</p>
                        </div>
                        <div className="users-stats">
                            <span className="stat-label">Łącznie:</span>
                            <span className="stat-value">{totalElements}</span>
                        </div>
                    </div>

                    {error && (
                            <div className="error-banner">
                                <p>{error}</p>
                            </div>
                    )}

                    {users.length === 0 ? (
                            <div className="empty-state">
                                <p>Nie znaleziono użytkowników.</p>
                            </div>
                    ) : (
                            <div className="users-content">
                                <div className="users-table-container">
                                    <table className="users-table">
                                        <thead>
                                        <tr>
                                            <th>Imię i nazwisko</th>
                                            <th>Data urodzenia</th>
                                            <th>Wiek</th>
                                            <th>Wzrost</th>
                                            <th></th>
                                        </tr>
                                        </thead>
                                        <tbody>
                                        {users.map(user => (
                                                <tr key={user.id} className="user-row">
                                                    <td>
                                                        <div className="user-name">
                                                            <div className="user-avatar">
                                                                {user.firstName?.charAt(0)}{user.lastName?.charAt(0)}
                                                            </div>
                                                            <span>{user.firstName} {user.lastName}</span>
                                                        </div>
                                                    </td>
                                                    <td>{formatDate(user.dateOfBirth)}</td>
                                                    <td>{calculateAge(user.dateOfBirth)} lat</td>
                                                    <td>{user.height ? `${user.height} cm` : '-'}</td>
                                                    <td>
                                                        <button
                                                                className="message-btn"
                                                                onClick={() => {}}
                                                                title="Wyślij wiadomość"
                                                        >
                                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                                                <path d="M2 5C2 3.89543 2.89543 3 4 3H16C17.1046 3 18 3.89543 18 5V13C18 14.1046 17.1046 15 16 15H6L2 18V5Z" fill="currentColor"/>
                                                            </svg>
                                                        </button>
                                                    </td>
                                                </tr>
                                        ))}
                                        </tbody>
                                    </table>
                                </div>

                                {totalPages > 1 && (
                                        <div className="pagination">
                                            <button
                                                    className="pagination-btn"
                                                    onClick={handlePreviousPage}
                                                    disabled={currentPage === 0}
                                            >
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                                    <path d="M12 16L6 10L12 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                                </svg>
                                                Poprzednia
                                            </button>

                                            <div className="pagination-info">
                                                <span>Strona {currentPage + 1} z {totalPages}</span>
                                                <span className="pagination-details">
                                        ({currentPage * pageSize + 1}-{Math.min((currentPage + 1) * pageSize, totalElements)} z {totalElements})
                                    </span>
                                            </div>

                                            <button
                                                    className="pagination-btn"
                                                    onClick={handleNextPage}
                                                    disabled={currentPage >= totalPages - 1}
                                            >
                                                Następna
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                                    <path d="M8 4L14 10L8 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                                </svg>
                                            </button>
                                        </div>
                                )}
                            </div>
                    )}
                </main>
            </div>
    );
};

export default Profiles;