import React from 'react';
import { Dumbbell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useRegistration } from '../../hooks/useRegistration';
import HeroSection from '../../components/HeroSection';
import RegistrationForm from '../../components/RegistrationForm';
import './RegistrationPage.css';

export default function RegistrationPage() {
    const navigate = useNavigate();
    const registration = useRegistration();

    return (
            <div className="register-container">
                <HeroSection />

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

                            <RegistrationForm
                                    email={registration.email}
                                    password={registration.password}
                                    confirmPassword={registration.confirmPassword}
                                    accountType={registration.accountType}
                                    isLoading={registration.isLoading}
                                    emailStatus={registration.emailStatus}
                                    onEmailChange={registration.setEmail}
                                    onPasswordChange={registration.setPassword}
                                    onConfirmPasswordChange={registration.setConfirmPassword}
                                    onAccountTypeChange={registration.setAccountType}
                                    onSubmit={registration.handleRegister}
                            />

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
                                        disabled={registration.isLoading}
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