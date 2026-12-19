
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    Code2,
    Compass,
    FolderCode,
    Star,
    UserRound,
    LogOut,
    Bot
} from "lucide-react";
import useAuth from "../hooks/useAuth";
import "./Navbar.css";

function Navbar() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    function handleLogout() {
        logout();
        navigate("/login");
    }

    const navItems = [
        { path: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
        { path: "/submit-code", icon: Code2, label: "Submit Code" },
        { path: "/explore-code", icon: Compass, label: "Explore Code" },
        { path: "/my-codes", icon: FolderCode, label: "My Codes" },
        { path: "/my-reviews", icon: Star, label: "My Reviews" },
        { path: "/profile", icon: UserRound, label: "Profile" }
    ];

    return (
        <nav className="navbar">
            <Link to="/dashboard" className="navbar-logo">
                <div className="logo-mascot">
                    <Bot size={29} strokeWidth={2.2} />
                    <span className="logo-glow"></span>
                </div>

                <div className="logo-text">
                    <div>
                        <span>Code</span>Review<span className="logo-dot">.</span>
                    </div>
                    <small>CODE • CREATE • REVIEW</small>
                </div>
            </Link>

            <div className="navbar-links">
                {navItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `nav-link ${isActive ? "active" : ""}`
                            }
                        >
                            <Icon className="nav-icon" size={17} strokeWidth={2} />
                            <span>{item.label}</span>
                        </NavLink>
                    );
                })}
            </div>

            <div className="navbar-user">
                <div className="user-avatar">
                    {(user?.name || "U").charAt(0).toUpperCase()}
                    <span className="avatar-status"></span>
                </div>

                <div className="user-info">
                    <span className="user-name">
                        {user?.name || "User"}
                    </span>
                    <small>Developer</small>
                </div>

                <button
                    className="logout-button"
                    onClick={handleLogout}
                >
                    <LogOut size={16} />
                    <span>Logout</span>
                </button>
            </div>
        </nav>
    );
}

export default Navbar;
