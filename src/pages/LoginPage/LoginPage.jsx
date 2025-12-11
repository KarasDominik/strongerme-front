import React, {useState} from 'react';
import {Dumbbell, Lock, User} from 'lucide-react';
import './LoginPage.css';
import {useNavigate} from "react-router-dom";
import {useToast} from "../../components/Toast.jsx";
import {useAuth} from "../../AuthContext.jsx";

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);

    const navigate = useNavigate();
    const toast = useToast();
    const { login }  = useAuth();

    async function handleLogin(e) {
        e.preventDefault();
        const response = await fetch("/api/v1/users/login", {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password,
                rememberMe: rememberMe
            })
        })

        if (!response.ok) {
            toast.error('Logowanie nie powiodło się');
        } else {
            const result = await response.json();
            const token = result.token;
            console.log(token);
            login(token);

            await handleLoginSuccess(token);
        }
    }

    async function handleLoginSuccess(token) {

        const response = await fetch("/api/v1/users/me", {
            method: 'GET',
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            toast.error("Nie udało się pobrać danych użytkownika");
            return;
        }

        const data = await response.json();

        if (data.hasProfile) {
            navigate("/dashboard");
        } else {
            console.log("Works!")
            navigate("/create-profile");
        }
    }


    return (
            <div className="login-container">
                <div className="login-wrapper">
                    <div className="login-header">
                        <div className="logo-icon">
                            <Dumbbell className="dumbbell-icon" strokeWidth={2.5} />
                        </div>
                        <h1 className="app-title">StrongerMe</h1>
                        <p className="app-subtitle">Twój trener personalny online</p>
                    </div>

                    <div className="login-card">
                        <h2 className="card-title">Zaloguj się</h2>

                        <form onSubmit={handleLogin} className="login-form">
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
                                            required
                                    />
                                </div>
                            </div>

                            <div className="form-options">
                                <div className="remember-me">
                                    <input
                                            id="remember-me"
                                            type="checkbox"
                                            checked={rememberMe}
                                            onChange={(e) => setRememberMe(e.target.checked)}
                                            className="checkbox"
                                    />
                                    <label htmlFor="remember-me" className="checkbox-label">
                                        Zapamiętaj mnie
                                    </label>
                                </div>
                                <a
                                        className="forgot-password"
                                        onClick={() => {navigate("/reset-password");}}
                                        href="#"
                                >
                                    Zapomniałeś hasła?
                                </a>
                            </div>

                            <button type="submit" className="btn btn-primary">
                                Zaloguj się
                            </button>
                        </form>

                        <div className="separator">
                            <div className="separator-line"></div>
                            <span className="separator-text">lub</span>
                            <div className="separator-line"></div>
                        </div>

                        <div className="register-section">
                            <p className="register-text">Nie masz jeszcze konta?</p>
                            <button
                                    onClick={() => navigate('/register')}
                                    className="btn btn-secondary"
                            >
                                Załóż konto
                            </button>
                        </div>
                    </div>

                    <p className="footer-text">
                        © 2025 StrongerMe. Wszystkie prawa zastrzeżone.
                    </p>
                </div>
            </div>
    );
}