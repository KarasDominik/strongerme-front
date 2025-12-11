import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../AuthContext.jsx';
import './ProfileSetup.css';

const CreateTrainerProfile = () => {
    const navigate = useNavigate();
    const { getToken } = useAuth();

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        gender: 'male',
        dateOfBirth: '',
        trainerSince: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleGenderSelect = (gender) => {
        setFormData(prev => ({
            ...prev,
            gender: gender
        }));
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.firstName.trim()) {
            newErrors.firstName = 'Imię jest wymagane';
        }

        if (!formData.lastName.trim()) {
            newErrors.lastName = 'Nazwisko jest wymagane';
        }

        if (!formData.dateOfBirth) {
            newErrors.dateOfBirth = 'Data urodzenia jest wymagana';
        }

        if (!formData.trainerSince) {
            newErrors.trainerSince = 'Data rozpoczęcia pracy jest wymagana';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const token = getToken();
        if (!token) {
            setErrors({
                submit: 'Brak autoryzacji. Zaloguj się ponownie.'
            });
            navigate('/login');
            return;
        }

        setIsSubmitting(true);

        try {
            const requestData = {
                firstName: formData.firstName.trim(),
                lastName: formData.lastName.trim(),
                dateOfBirth: formData.dateOfBirth,
                trainerSince: formData.trainerSince
            };

            console.log('Wysyłanie danych:', requestData);

            const response = await fetch('/api/v1/trainer/useraccount/profile', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(requestData)
            });

            if (!response.ok) {
                if (response.status === 401) {
                    localStorage.removeItem('token');
                    navigate('/login');
                    throw new Error('Sesja wygasła. Zaloguj się ponownie.');
                }

                const errorData = await response.json().catch(() => null);
                throw new Error(errorData?.message || 'Wystąpił błąd podczas zapisywania profilu');
            }

            console.log('Profil trenera utworzony pomyślnie');
            navigate('/dashboard');

        } catch (error) {
            console.error('Błąd podczas tworzenia profilu:', error);

            setErrors({
                submit: error.message || 'Nie udało się zapisać profilu. Spróbuj ponownie.'
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
            <div className="profile-setup-container">
                <div className="profile-setup-card">
                    <div className="logo-container">
                        <div className="logo">
                            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                                <rect width="40" height="40" rx="8" fill="#6366F1"/>
                                <path d="M15 20L18 23L25 16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </div>
                        <h1 className="app-name">StrongerMe</h1>
                    </div>

                    <div className="form-header">
                        <h2>Uzupełnij profil</h2>
                        <p className="form-subtitle">Dane trenera</p>
                    </div>

                    <form onSubmit={handleSubmit} className="profile-form">
                        {errors.submit && (
                                <div className="error-banner">
                                    {errors.submit}
                                </div>
                        )}

                        <div className="form-group">
                            <label htmlFor="firstName">Imię</label>
                            <div className="input-wrapper">
                                <svg className="input-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M10 10C12.7614 10 15 7.76142 15 5C15 2.23858 12.7614 0 10 0C7.23858 0 5 2.23858 5 5C5 7.76142 7.23858 10 10 10Z" fill="#9CA3AF"/>
                                    <path d="M10 12.5C5.58172 12.5 2 14.7386 2 17.5V20H18V17.5C18 14.7386 14.4183 12.5 10 12.5Z" fill="#9CA3AF"/>
                                </svg>
                                <input
                                        type="text"
                                        id="firstName"
                                        name="firstName"
                                        placeholder="Jan"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        className={errors.firstName ? 'error' : ''}
                                        disabled={isSubmitting}
                                />
                            </div>
                            {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="lastName">Nazwisko</label>
                            <div className="input-wrapper">
                                <svg className="input-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M10 10C12.7614 10 15 7.76142 15 5C15 2.23858 12.7614 0 10 0C7.23858 0 5 2.23858 5 5C5 7.76142 7.23858 10 10 10Z" fill="#9CA3AF"/>
                                    <path d="M10 12.5C5.58172 12.5 2 14.7386 2 17.5V20H18V17.5C18 14.7386 14.4183 12.5 10 12.5Z" fill="#9CA3AF"/>
                                </svg>
                                <input
                                        type="text"
                                        id="lastName"
                                        name="lastName"
                                        placeholder="Kowalski"
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                        className={errors.lastName ? 'error' : ''}
                                        disabled={isSubmitting}
                                />
                            </div>
                            {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                        </div>

                        <div className="form-group">
                            <label>Płeć</label>
                            <div className="gender-buttons">
                                <button
                                        type="button"
                                        className={`gender-btn ${formData.gender === 'male' ? 'active' : ''}`}
                                        onClick={() => handleGenderSelect('male')}
                                        disabled={isSubmitting}
                                >
                                    Mężczyzna
                                </button>
                                <button
                                        type="button"
                                        className={`gender-btn ${formData.gender === 'female' ? 'active' : ''}`}
                                        onClick={() => handleGenderSelect('female')}
                                        disabled={isSubmitting}
                                >
                                    Kobieta
                                </button>
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="dateOfBirth">Data urodzenia</label>
                            <div className="input-wrapper">
                                <svg className="input-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <rect x="2" y="4" width="16" height="14" rx="2" stroke="#9CA3AF" strokeWidth="1.5"/>
                                    <path d="M2 8H18" stroke="#9CA3AF" strokeWidth="1.5"/>
                                    <path d="M6 2V6M14 2V6" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/>
                                </svg>
                                <input
                                        type="date"
                                        id="dateOfBirth"
                                        name="dateOfBirth"
                                        placeholder="dd.mm.rrrr"
                                        value={formData.dateOfBirth}
                                        onChange={handleInputChange}
                                        className={errors.dateOfBirth ? 'error' : ''}
                                        disabled={isSubmitting}
                                />
                            </div>
                            {errors.dateOfBirth && <span className="error-message">{errors.dateOfBirth}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="trainerSince">Data rozpoczęcia pracy jako trener</label>
                            <div className="input-wrapper">
                                <svg className="input-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <rect x="2" y="4" width="16" height="14" rx="2" stroke="#9CA3AF" strokeWidth="1.5"/>
                                    <path d="M2 8H18" stroke="#9CA3AF" strokeWidth="1.5"/>
                                    <path d="M6 2V6M14 2V6" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round"/>
                                </svg>
                                <input
                                        type="date"
                                        id="trainerSince"
                                        name="trainerSince"
                                        placeholder="dd.mm.rrrr"
                                        value={formData.trainerSince}
                                        onChange={handleInputChange}
                                        className={errors.trainerSince ? 'error' : ''}
                                        disabled={isSubmitting}
                                />
                            </div>
                            {errors.trainerSince && <span className="error-message">{errors.trainerSince}</span>}
                        </div>

                        <button type="submit" className="submit-btn" disabled={isSubmitting}>
                            {isSubmitting ? 'Zapisywanie...' : 'Zapisz i kontynuuj'}
                        </button>

                        <p className="form-note">
                            Będziesz mógł edytować te dane później w ustawieniach
                        </p>
                    </form>

                    <div className="form-footer">
                        © 2025 StrongerMe. Wszystkie prawa zastrzeżone.
                    </div>
                </div>
            </div>
    );
};

export default CreateTrainerProfile;