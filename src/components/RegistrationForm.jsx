import React from 'react';
import {User, Lock, Loader2, CheckCircle, XCircle} from 'lucide-react';

export default function RegistrationForm({
                                             email,
                                             password,
                                             confirmPassword,
                                             accountType,
                                             isLoading,
                                             emailStatus,
                                             onEmailChange,
                                             onPasswordChange,
                                             onConfirmPasswordChange,
                                             onAccountTypeChange,
                                             onSubmit
                                         }) {
    return (
            <div className="register-form">
                <div className="form-group">
                    <label className="form-label">Typ konta</label>
                    <div className="account-type-buttons">
                        <button
                                type="button"
                                onClick={() => onAccountTypeChange('MEMBER')}
                                className={`account-type-btn ${accountType === 'MEMBER' ? 'active' : ''}`}
                                disabled={isLoading}
                        >
                            Użytkownik
                        </button>
                        <button
                                type="button"
                                onClick={() => onAccountTypeChange('TRAINER')}
                                className={`account-type-btn ${accountType === 'TRAINER' ? 'active' : ''}`}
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
                                onChange={(e) => onEmailChange(e.target.value)}
                                className={`form-input ${
                                        emailStatus === 'available' ? 'input-success' :
                                        emailStatus === 'taken' ? 'input-error' : ''
                                }`}
                                placeholder="twoj@email.com"
                                disabled={isLoading}
                                required
                        />
                        {emailStatus && (
                                <div className="input-status-icon">
                                    {emailStatus === 'checking' && (
                                            <Loader2 className="icon icon-loading" size={20} />
                                    )}
                                    {emailStatus === 'available' && (
                                            <CheckCircle className="icon icon-success" size={20} />
                                    )}
                                    {emailStatus === 'taken' && (
                                            <XCircle className="icon icon-error" size={20} />
                                    )}
                                </div>
                        )}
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
                                onChange={(e) => onPasswordChange(e.target.value)}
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
                                onChange={(e) => onConfirmPasswordChange(e.target.value)}
                                className="form-input"
                                placeholder="••••••••"
                                disabled={isLoading}
                                required
                        />
                    </div>
                </div>

                <button
                        onClick={onSubmit}
                        className="btn btn-primary"
                        disabled={isLoading}
                >
                    {isLoading ? 'Rejestrowanie...' : 'Zarejestruj się'}
                </button>
            </div>
    );
}