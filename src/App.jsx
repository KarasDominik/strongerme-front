import React from 'react';
import {ToastProvider} from './components/Toast';
import {AuthProvider} from "./AuthContext.jsx";
import AppRoutes from "./AppRoutes.jsx";

function App() {
    return (
            <AuthProvider>
                <ToastProvider>
                    <AppRoutes />
                </ToastProvider>
            </AuthProvider>
    );
}

export default App;