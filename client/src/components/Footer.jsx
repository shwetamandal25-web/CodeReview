
import { Link } from "react-router-dom";
import {
    Code2,
    LayoutDashboard,
    Send,
    Compass,
    UserRound,
    FolderCode,
    Star,
    ArrowUpRight,
    Heart
} from "lucide-react";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-glow footer-glow-one"></div>
            <div className="footer-glow footer-glow-two"></div>

            <div className="footer-content">
                <div className="footer-brand">
                    <Link to="/dashboard" className="footer-logo">
                        <div className="footer-logo-icon">
                            <Code2 size={25} />
                        </div>

                        <div className="footer-logo-text">
                            <span>Code</span>Review<span className="footer-logo-dot">.</span>
                        </div>
                    </Link>

                    <p>
                        A community where developers share code, exchange
                        feedback, and learn together. Keep coding, keep growing!
                    </p>

                    <div className="footer-tagline">
                        <span className="tagline-dot"></span>
                        CODE • CREATE • REVIEW
                    </div>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>

                    <Link to="/dashboard">
                        <LayoutDashboard size={15} />
                        Dashboard
                    </Link>

                    <Link to="/submit-code">
                        <Send size={15} />
                        Submit Code
                    </Link>

                    <Link to="/explore-code">
                        <Compass size={15} />
                        Explore Code
                    </Link>

                    <Link to="/profile">
                        <UserRound size={15} />
                        My Profile
                    </Link>
                </div>

                <div className="footer-links">
                    <h3>My Activity</h3>

                    <Link to="/my-codes">
                        <FolderCode size={15} />
                        My Codes
                    </Link>

                    <Link to="/my-reviews">
                        <Star size={15} />
                        My Reviews
                    </Link>
                </div>
            </div>

            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} CodeReview. All rights reserved.
                </p>

                <p className="footer-made">
                    Built for developers, with <Heart size={13} /> for developers.
                </p>

                <Link to="/dashboard" className="footer-top-link">
                    Back to top <ArrowUpRight size={14} />
                </Link>
            </div>
        </footer>
    );
}

export default Footer;
