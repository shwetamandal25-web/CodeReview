
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import SubmitCode from "./pages/SubmitCode";
import ExploreCode from "./pages/ExploreCode";
import CodeDetails from "./pages/CodeDetails";
import MyCodes from "./pages/MyCodes";
import MyReviews from "./pages/MyReviews";
import Profile from "./pages/Profile";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function ProtectedRoute({ children }) {
    const token = localStorage.getItem("token");

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="app-shell">
            <Navbar />

            <main className="app-main">
                {children}
            </main>

            <Footer />
        </div>
    );
}

function App() {
    return (
        <BrowserRouter
            future={{
                v7_startTransition: true,
                v7_relativeSplatPath: true
            }}
        >
            <Routes>
                <Route path="/" element={<Navigate to="/register" replace />} />

                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />

                <Route
                    path="/dashboard"
                    element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
                />

                <Route
                    path="/submit-code"
                    element={<ProtectedRoute><SubmitCode /></ProtectedRoute>}
                />

                <Route
                    path="/explore-code"
                    element={<ProtectedRoute><ExploreCode /></ProtectedRoute>}
                />

                <Route
                    path="/code/:id"
                    element={<ProtectedRoute><CodeDetails /></ProtectedRoute>}
                />

                <Route
                    path="/my-codes"
                    element={<ProtectedRoute><MyCodes /></ProtectedRoute>}
                />

                <Route
                    path="/my-reviews"
                    element={<ProtectedRoute><MyReviews /></ProtectedRoute>}
                />

                <Route
                    path="/profile"
                    element={<ProtectedRoute><Profile /></ProtectedRoute>}
                />

                <Route path="*" element={<Navigate to="/register" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
