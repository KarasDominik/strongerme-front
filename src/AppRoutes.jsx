import React, {lazy} from 'react';
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import RegistrationPage from './pages/RegistrationPage/RegistrationPage.jsx';
import LoginPage from './pages/LoginPage/LoginPage.jsx';
import {useAuth} from "./AuthContext.jsx";
import ResetPassword from "./pages/ResetPasswordPage/ResetPassword.jsx";
import CreateUserProfile from "./pages/Profile/CreateUserProfile.jsx";
import CreateTrainerProfile from "./pages/Profile/CreateTrainerProfile.jsx";
import Measurements from "./pages/Member/Measurements/Measurements.jsx";
import Profiles from "./pages/Member/Profiles/Profiles.jsx";

const TrainerDashboard = lazy(() => import("./pages/Trainer/Dashboard/Dashboard"));
const MemberDashboard = lazy(() => import("./pages/Member/Dashboard/Dashboard"));

const MemberProfile = lazy(() => import("./pages/Member/Profile/Profile.jsx"));

export default function AppRoutes() {
    const { user } = useAuth();

    return (
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<LoginPage />} />
                    <Route path="/register" element={<RegistrationPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/reset-password" element={<ResetPassword />} />
                    {user?.role === 'TRAINER' && (
                            <Route path="/create-profile" element={<CreateTrainerProfile />} />
                    )}
                    {user?.role === 'MEMBER' && (
                            <Route path="/create-profile" element={<CreateUserProfile />} />
                    )}
                    {user?.role === 'TRAINER' && (
                            <Route path="/dashboard" element={<TrainerDashboard />} />
                    )}
                    {user?.role === 'MEMBER' && (
                            <Route path="/dashboard" element={<MemberDashboard />} />
                    )}
                    {user?.role === 'MEMBER' && (
                            <Route path="/measurements" element={<Measurements />} />
                    )}
                    {user?.role === 'MEMBER' && (
                            <Route path="/profile" element={<MemberProfile />} />
                    )}
                    {user?.role === 'MEMBER' && (
                            <Route path="/profiles" element={<Profiles />} />
                    )}
                </Routes>
            </BrowserRouter>
    );
}