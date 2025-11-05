import React, {lazy} from 'react';
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import RegistrationPage from './pages/RegistrationPage/RegistrationPage.jsx';
import LoginPage from './pages/LoginPage/LoginPage.jsx';
import {useAuth} from "./AuthContext.jsx";

const TrainerDashboard = lazy(() => import("./pages/Trainer/Dashboard/Dashboard"));
const MemberDashboard = lazy(() => import("./pages/Member/Dashboard/Dashboard"));

export default function AppRoutes() {
    const { user } = useAuth();

    return (
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<RegistrationPage />} />
                    <Route path="/register" element={<RegistrationPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    {user?.role === 'TRAINER' && (
                            <Route path="/dashboard" element={<TrainerDashboard />} />
                    )}
                    {user?.role === 'MEMBER' && (
                            <Route path="/dashboard" element={<MemberDashboard />} />
                    )}
                </Routes>
            </BrowserRouter>
    );
}