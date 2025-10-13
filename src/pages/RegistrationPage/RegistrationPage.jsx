import React, { useState } from 'react';
import { User, Lock, Dumbbell, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './RegistrationPage.css';

export default function RegistrationPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [accountType, setAccountType] = useState('user');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleRegister = async () => {
        // Wyczyść poprzednie błędy
        setError('');

        // Walidacja
        if (!email || !password || !confirmPassword) {
            setError('Wszystkie pola są wymagane');
            return;
        }

        if (password !== confirmPassword) {
            setError('Hasła nie są identyczne!');
            return;
        }

        if (password.length < 6) {
            setError('Hasło musi mieć minimum 6 znaków');
            return;
        }

        // Rozpocznij ładowanie
        setIsLoading(true);

        try {
            const response = await fetch('http://localhost:8080/api/v1/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: email,
                    password: password,
                    accountType: accountType
                })
            });

            const data = await response.json();

            if (response.ok) {
                // Sukces - przekieruj do logowania
                alert('Konto zostało utworzone! Możesz się teraz zalogować.');
                navigate('/login');
            } else {
                // Błąd z serwera
                setError(data.message || 'Wystąpił błąd podczas rejestracji');
            }
        } catch (err) {
            // Błąd połączenia
            setError('Nie można połączyć z serwerem. Sprawdź czy backend działa.');
            console.error('Błąd rejestracji:', err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
            <div className="register-container">
                {/* Lewa strona - Hero section */}
                <div className="hero-section">
                    <div className="hero-background">
                        <div className="hero-blob hero-blob-1"></div>
                        <div className="hero-blob hero-blob-2"></div>
                    </div>

                    <div className="hero-content">
                        <div className="hero-header">
                            <div className="hero-logo">
                                <Dumbbell className="hero-dumbbell" strokeWidth={2.5} />
                            </div>
                            <h1 className="hero-title">Dołącz do nas</h1>
                            <p className="hero-subtitle">
                                Zacznij swoją drogę do lepszej formy już dziś
                            </p>
                        </div>

                        <div className="benefits-list">
                            <div className="benefit-item">
                                <CheckCircle2 className="benefit-icon" />
                                <p className="benefit-text">Darmowe konto bez ukrytych opłat</p>
                            </div>
                            <div className="benefit-item">
                                <CheckCircle2 className="benefit-icon" />
                                <p className="benefit-text">Dostęp do wszystkich funkcji podstawowych</p>
                            </div>
                            <div className="benefit-item">
                                <CheckCircle2 className="benefit-icon" />
                                <p className="benefit-text">Wsparcie społeczności trenerów i sportowców</p>
                            </div>
                            <div className="benefit-item">
                                <CheckCircle2 className="benefit-icon" />
                                <p className="benefit-text">Profesjonalne narzędzia do śledzenia postępów</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Prawa strona - Formularz rejestracji */}
                <div className="form-section">
                    <div className="form-wrapper">
                        <div className="mobile-header">
                            <div className="mobile-logo">
                                <Dumbbell className="mobile-dumbbell" strokeWidth={2.5} />
                            </div>
                            <h1 className="mobile-title">StrongerMe</h1>
                        </div>

                        <div className="register-card">
                            <h2 className="card-title">Utwórz konto</h2>
                            <p className="card-subtitle">Wypełnij dane, aby rozpocząć</p>

                            {/* Wyświetlanie błędów */}
                            {error && (
                                    <div className="error-message">
                                        {error}
                                    </div>
                            )}

                            <div className="register-form">
                                <div className="form-group">
                                    <label className="form-label">
                                        Typ konta
                                    </label>
                                    <div className="account-type-buttons">
                                        <button
                                                type="button"
                                                onClick={() => setAccountType('user')}
                                                className={`account-type-btn ${accountType === 'user' ? 'active' : ''}`}
                                                disabled={isLoading}
                                        >
                                            Użytkownik
                                        </button>
                                        <button
                                                type="button"
                                                onClick={() => setAccountType('trainer')}
                                                className={`account-type-btn ${accountType === 'trainer' ? 'active' : ''}`}
                                                disabled={isLoading}
                                        >
                                            Trener
                                        </button>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email" className="form-label">
                                        Email
                                    </label>
                                    <div className="input-wrapper">
                                        <div className="input-icon">
                                            <User className="icon" />
                                        </div>
                                        <input
                                                id="email"
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="form-input"
                                                placeholder="twoj@email.com"
                                                disabled={isLoading}
                                                required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="password" className="form-label">
                                        Hasło
                                    </label>
                                    <div className="input-wrapper">
                                        <div className="input-icon">
                                            <Lock className="icon" />
                                        </div>
                                        <input
                                                id="password"
                                                type="password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                className="form-input"
                                                placeholder="••••••••"
                                                disabled={isLoading}
                                                required
                                        />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="confirmPassword" className="form-label">
                                        Powtórz hasło
                                    </label>
                                    <div className="input-wrapper">
                                        <div className="input-icon">
                                            <Lock className="icon" />
                                        </div>
                                        <input
                                                id="confirmPassword"
                                                type="password"
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                                className="form-input"
                                                placeholder="••••••••"
                                                disabled={isLoading}
                                                required
                                        />
                                    </div>
                                </div>

                                <button
                                        onClick={handleRegister}
                                        className="btn btn-primary"
                                        disabled={isLoading}
                                >
                                    {isLoading ? 'Rejestrowanie...' : 'Zarejestruj się'}
                                </button>
                            </div>

                            <div className="separator">
                                <div className="separator-line"></div>
                                <span className="separator-text">lub</span>
                                <div className="separator-line"></div>
                            </div>

                            <div className="login-section">
                                <p className="login-text">Masz już konto?</p>
                                <button
                                        onClick={() => navigate('/login')}
                                        className="btn btn-secondary"
                                        disabled={isLoading}
                                >
                                    Zaloguj się
                                </button>
                            </div>
                        </div>

                        <p className="footer-text">
                            © 2025 StrongerMe. Wszystkie prawa zastrzeżone.
                        </p>
                    </div>
                </div>
            </div>
    );
}