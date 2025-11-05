import {jwtDecode} from "jwt-decode";

export async function registerUser(userData) {
    const response = await fetch('/api/v1/users', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.errorMessage || 'Wystąpił błąd podczas rejestracji');
    }

    return data;
}

export const login = async (formData) => {
    const response = await fetch("/api/v1/users/login", {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    })

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.errorMessage || 'Logowanie nie powiodło się');
    } else {
        const token = data.token;
        const decoded = jwtDecode(token);
        localStorage.setItem('userRole', decoded.role);
        localStorage.setItem('token', token);
    }
}