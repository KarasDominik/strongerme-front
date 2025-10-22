import {useEffect, useState} from 'react';
import { useToast } from '../components/Toast';
import { registerUser } from '../api/auth';

export function useRegistration() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [accountType, setAccountType] = useState('MEMBER');
    const [isLoading, setIsLoading] = useState(false);

    const [emailStatus, setEmailStatus] = useState(null);
    const [emailMessage, setEmailMessage] = useState('');

    const toast = useToast();

    useEffect(() => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            setEmailStatus(null);
            setEmailMessage('');
            return;
        }

        const timer = setTimeout(async () => {
            setEmailStatus('checking');
            setEmailMessage('Sprawdzanie dostępności...');

            try {
                const params = new URLSearchParams();
                params.append("email", email);
                const response = await fetch(`/api/v1/users?${params}`, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });

                if (!response.ok) {
                    throw new Error('Błąd sprawdzania emaila');
                }

                const data = await response.json();
                if (!data.emailTaken) {
                    toast.success('Email jest dostępny!')
                    setEmailStatus('available');
                    setEmailMessage('Email dostępny');
                } else {
                    toast.error("Email jest już zajęty");
                    setEmailStatus('taken');
                    setEmailMessage('Email jest już zajęty');
                }
            } catch (error) {
                console.error('Error checking email:', error);
                setEmailStatus('error');
                setEmailMessage('Nie można sprawdzić dostępności emaila');
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [email]);

    const validateForm = () => {
        if (!email || !password || !confirmPassword) {
            toast.warning('Wszystkie pola są wymagane');
            return false;
        }

        if (password !== confirmPassword) {
            toast.error('Hasła nie są identyczne!');
            return false;
        }

        if (password.length < 5 || password.length > 20) {
            toast.warning('Hasło musi zawierać od 5 do 20 znaków');
            return false;
        }

        if (!/[a-z]/.test(password)) {
            toast.warning('Hasło musi zawierać co najmniej jedną małą literę');
            return false;
        }

        if (!/[A-Z]/.test(password)) {
            toast.warning('Hasło musi zawierać co najmniej jedną dużą literę');
            return false;
        }

        if (!/\d/.test(password)) {
            toast.warning('Hasło musi zawierać co najmniej jedną cyfrę');
            return false;
        }

        if (!/[@$!%*?&#^()_+\-=[\]{};':"\\|,.<>/]/.test(password)) {
            return { valid: false, message: 'Hasło musi zawierać znak specjalny' };
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            toast.warning('Podaj prawidłowy adres email');
            return false;
        }

        return true;
    };

    function clearForm() {
        setEmail('');
        setPassword('');
        setConfirmPassword('');
    }

    const handleRegister = async () => {
        if (!validateForm()) {
            return;
        }

        setIsLoading(true);
        try {
            await registerUser({
                email: email,
                password: password,
                type: accountType.toUpperCase()
            });

            toast.success('Konto zostało utworzone!');
            toast.success('Aby dokończyć rejestrację, zaloguj się do swojej skrzynki e-mail i kliknij w link potwierdzający', 10000);
            clearForm();
        } catch (err) {
            if (err.message.includes('połączyć')) {
                toast.error('Nie można połączyć z serwerem.');
            } else {
                toast.error(err.message);
            }
            console.error('Błąd rejestracji:', err);
        } finally {
            setIsLoading(false);
        }
    };

    const resetForm = () => {
        setEmail('');
        setPassword('');
        setConfirmPassword('');
        setAccountType('MEMBER');
    };

    return {
        email,
        password,
        confirmPassword,
        accountType,
        isLoading,
        emailStatus,
        emailMessage,

        setEmail,
        setPassword,
        setConfirmPassword,
        setAccountType,

        handleRegister,
        resetForm
    };
}