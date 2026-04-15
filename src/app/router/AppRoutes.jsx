import { Routes, Route } from "react-router-dom"
import { AuthPage } from "../../features/auth/pages/AuthPage";
import { DashboardPage } from "../layouts/DashboardPage";

export const AppRoutes = () => {
    return (
        <Routes>
            {/* Public */}
            <Route path="/" element={<AuthPage />} />

            {/*protegido por role */}
            <Route path="/dashboard/*" element={<DashboardPage />} />

        </Routes>
    );
}