import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../AuthContext.jsx';
import Menu from '../Menu/Menu.jsx';
import './Profile.css';

const Profile = () => {
    const navigate = useNavigate();
    const { getToken, logout } = useAuth();

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        height: ''
    });

    const [formErrors, setFormErrors] = useState({});

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        const token = getToken();
        if (!token) {
            navigate('/login');
            return;
        }

        try {
            setLoading(true);
            const response = await fetch('/api/v1/member/useraccount/profile', {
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
                throw new Error('Nie udało się pobrać profilu');
            }

            const data = await response.json();
            setProfile(data);
            setFormData({
                firstName: data.firstName || '',
                lastName: data.lastName || '',
                dateOfBirth: data.dateOfBirth || '',
                height: data.height || ''
            });
            setError(null);
        } catch (err) {
            setError(err.message);
            console.error('Error fetching profile:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Usuń błąd dla tego pola
        if (formErrors[name]) {
            setFormErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const errors = {};

        if (!formData.firstName.trim()) {
            errors.firstName = 'Imię jest wymagane';
        }

        if (!formData.lastName.trim()) {
            errors.lastName = 'Nazwisko jest wymagane';
        }

        if (!formData.dateOfBirth) {
            errors.dateOfBirth = 'Data urodzenia jest wymagana';
        } else {
            const birthDate = new Date(formData.dateOfBirth);
            const today = new Date();
            const age = today.getFullYear() - birthDate.getFullYear();
            if (age < 0 || age > 120) {
                errors.dateOfBirth = 'Nieprawidłowa data urodzenia';
            }
        }

        if (!formData.height) {
            errors.height = 'Wzrost jest wymagany';
        } else {
            const height = parseInt(formData.height, 10);
            if (height < 100 || height > 250) {
                errors.height = 'Wzrost musi być między 100 a 250 cm';
            }
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const token = getToken();
        if (!token) {
            navigate('/login');
            return;
        }

        try {
            setIsSaving(true);
            setError(null);

            const payload = {
                firstName: formData.firstName.trim(),
                lastName: formData.lastName.trim(),
                dateOfBirth: formData.dateOfBirth,
                height: parseInt(formData.height, 10)
            };

            const response = await fetch('/api/v1/member/useraccount/profile', {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (response.status === 401) {
                logout();
                navigate('/login');
                return;
            }

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Nie udało się zaktualizować profilu');
            }

            // Odśwież dane profilu
            await fetchProfile();
            setIsEditing(false);
            setSuccessMessage('Profil został zaktualizowany pomyślnie');
            setTimeout(() => setSuccessMessage(''), 3000);
        } catch (err) {
            setError(err.message);
            console.error('Error updating profile:', err);
        } finally {
            setIsSaving(false);
        }
    };

    const handleCancel = () => {
        setFormData({
            firstName: profile.firstName || '',
            lastName: profile.lastName || '',
            dateOfBirth: profile.dateOfBirth || '',
            height: profile.height || ''
        });
        setFormErrors({});
        setIsEditing(false);
    };

    const calculateAge = (dateOfBirth) => {
        const today = new Date();
        const birthDate = new Date(dateOfBirth);
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    };

    if (loading) {
        return (
                <div className="dashboard-layout">
                    <Menu />
                    <main className="profile-main">
                        <div className="loading-container">
                            <p>Ładowanie profilu...</p>
                        </div>
                    </main>
                </div>
        );
    }

    if (!profile) {
        return (
                <div className="dashboard-layout">
                    <Menu />
                    <main className="profile-main">
                        <div className="error-state">
                            <p>Nie znaleziono profilu</p>
                        </div>
                    </main>
                </div>
        );
    }

    return (
            <div className="dashboard-layout">
                <Menu />

                <main className="profile-main">
                    <div className="profile-header">
                        <div>
                            <h1>Mój profil</h1>
                            <p>Zarządzaj swoimi danymi osobowymi</p>
                        </div>
                        {!isEditing && (
                                <button
                                        className="edit-profile-btn"
                                        onClick={() => setIsEditing(true)}
                                >
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" fill="currentColor"/>
                                    </svg>
                                    Edytuj profil
                                </button>
                        )}
                    </div>

                    {error && (
                            <div className="error-banner">
                                <p>{error}</p>
                            </div>
                    )}

                    {successMessage && (
                            <div className="success-banner">
                                <p>{successMessage}</p>
                            </div>
                    )}

                    <div className="profile-content">
                        <div className="profile-card">
                            <div className="profile-avatar-section">
                                <div className="profile-avatar">
                                    <span>{profile.firstName?.[0]}{profile.lastName?.[0]}</span>
                                </div>
                                <div className="profile-name-display">
                                    <h2>{profile.firstName} {profile.lastName}</h2>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit} className="profile-form">
                                <div className="form-section">
                                    <h3>Dane osobowe</h3>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label htmlFor="firstName">Imię</label>
                                            {isEditing ? (
                                                    <>
                                                        <input
                                                                type="text"
                                                                id="firstName"
                                                                name="firstName"
                                                                value={formData.firstName}
                                                                onChange={handleChange}
                                                                placeholder="Imię"
                                                                className={formErrors.firstName ? 'error' : ''}
                                                        />
                                                        {formErrors.firstName && (
                                                                <span className="field-error">{formErrors.firstName}</span>
                                                        )}
                                                    </>
                                            ) : (
                                                    <div className="form-value-display">{profile.firstName}</div>
                                            )}
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="lastName">Nazwisko</label>
                                            {isEditing ? (
                                                    <>
                                                        <input
                                                                type="text"
                                                                id="lastName"
                                                                name="lastName"
                                                                value={formData.lastName}
                                                                onChange={handleChange}
                                                                placeholder="Nazwisko"
                                                                className={formErrors.lastName ? 'error' : ''}
                                                        />
                                                        {formErrors.lastName && (
                                                                <span className="field-error">{formErrors.lastName}</span>
                                                        )}
                                                    </>
                                            ) : (
                                                    <div className="form-value-display">{profile.lastName}</div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label htmlFor="dateOfBirth">Data urodzenia</label>
                                            {isEditing ? (
                                                    <>
                                                        <input
                                                                type="date"
                                                                id="dateOfBirth"
                                                                name="dateOfBirth"
                                                                value={formData.dateOfBirth}
                                                                onChange={handleChange}
                                                                max={new Date().toISOString().split('T')[0]}
                                                                className={formErrors.dateOfBirth ? 'error' : ''}
                                                        />
                                                        {formErrors.dateOfBirth && (
                                                                <span className="field-error">{formErrors.dateOfBirth}</span>
                                                        )}
                                                    </>
                                            ) : (
                                                    <div className="form-value-display">
                                                        {new Date(profile.dateOfBirth).toLocaleDateString('pl-PL')}
                                                        <span className="age-indicator"> ({calculateAge(profile.dateOfBirth)} lat)</span>
                                                    </div>
                                            )}
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="height">Wzrost</label>
                                            {isEditing ? (
                                                    <>
                                                        <input
                                                                type="number"
                                                                id="height"
                                                                name="height"
                                                                value={formData.height}
                                                                onChange={handleChange}
                                                                placeholder="cm"
                                                                min="100"
                                                                max="250"
                                                                className={formErrors.height ? 'error' : ''}
                                                        />
                                                        {formErrors.height && (
                                                                <span className="field-error">{formErrors.height}</span>
                                                        )}
                                                    </>
                                            ) : (
                                                    <div className="form-value-display">{profile.height} cm</div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {isEditing && (
                                        <div className="form-actions">
                                            <button
                                                    type="button"
                                                    className="btn-secondary"
                                                    onClick={handleCancel}
                                                    disabled={isSaving}
                                            >
                                                Anuluj
                                            </button>
                                            <button
                                                    type="submit"
                                                    className="btn-primary"
                                                    disabled={isSaving}
                                            >
                                                {isSaving ? 'Zapisywanie...' : 'Zapisz zmiany'}
                                            </button>
                                        </div>
                                )}
                            </form>
                        </div>
                    </div>
                </main>
            </div>
    );
};

export default Profile;