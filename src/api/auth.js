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