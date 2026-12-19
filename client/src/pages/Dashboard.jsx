
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import "./Dashboard.css";

function Dashboard() {
    const navigate = useNavigate();
    const { user } = useAuth();

    const actions = [
        {
            title: "Submit Code",
            description: "Share your code and get valuable feedback from developers.",
            icon: "💻",
            tag: "CREATE",
            button: "Submit Code",
            path: "/submit-code",
            color: "blue"
        },
        {
            title: "Explore Code",
            description: "Discover amazing projects and learn from the community.",
            icon: "🚀",
            tag: "DISCOVER",
            button: "Explore Code",
            path: "/explore-code",
            color: "green"
        },
        {
            title: "My Codes",
            description: "Manage all your code submissions in one place.",
            icon: "📂",
            tag: "YOUR WORK",
            button: "View My Codes",
            path: "/my-codes",
            color: "orange"
        },
        {
            title: "My Reviews",
            description: "Share your knowledge and check your written feedback.",
            icon: "⭐",
            tag: "FEEDBACK",
            button: "View My Reviews",
            path: "/my-reviews",
            color: "pink"
        },
        {
            title: "My Profile",
            description: "Manage your developer identity and account information.",
            icon: "👤",
            tag: "ACCOUNT",
            button: "View Profile",
            path: "/profile",
            color: "cyan"
        }
    ];

    return (
        <div className="dashboard-page">

            <div className="dashboard-glow dashboard-glow-one"></div>
            <div className="dashboard-glow dashboard-glow-two"></div>

            <section className="dashboard-welcome">

                <div className="welcome-content">
                    <span className="dashboard-eyebrow">
                        ✦ CODEREVIEW DEVELOPER COMMUNITY
                    </span>

                    <h1>
                        Hey, {user?.name || "Developer"}!
                        <br />
                        <span>Ready to build something amazing?</span>
                    </h1>

                    <p>
                        Your coding journey continues here. Share your ideas,
                        explore projects, exchange feedback and grow together.
                    </p>

                    <div className="welcome-buttons">
                        <button
                            className="primary-dashboard-btn"
                            onClick={() => navigate("/submit-code")}
                        >
                            <span>＋</span> Submit New Code
                        </button>

                        <button
                            className="secondary-dashboard-btn"
                            onClick={() => navigate("/explore-code")}
                        >
                            Explore Community →
                        </button>
                    </div>

                    <div className="welcome-note">
                        <span className="online-dot"></span>
                        Your next great idea starts here!
                    </div>
                </div>

                <div className="welcome-illustration">

                    <div className="orbit orbit-one"></div>
                    <div className="orbit orbit-two"></div>

                    <div className="floating-code code-one">
                        {"</>"}
                    </div>

                    <div className="floating-code code-two">
                        {"{ }"}
                    </div>

                    <div className="floating-code code-three">
                        {"01"}
                    </div>

                    <div className="robot-platform">
                        <div className="robot-shadow"></div>
                        <div className="robot-mascot">🤖</div>
                    </div>

                    <div className="robot-caption">
                        <span>YOUR CODING BUDDY</span>
                        <strong>Let's Code! 🚀</strong>
                    </div>

                </div>
            </section>

            <section className="dashboard-section">

                <div className="dashboard-section-heading">
                    <div>
                        <span className="section-eyebrow">YOUR WORKSPACE</span>
                        <h2>Explore Your Space <span>✦</span></h2>
                        <p>Everything you need to keep building and improving.</p>
                    </div>

                    <div className="workspace-badge">
                        <span></span> 5 Quick Actions
                    </div>
                </div>

                <div className="dashboard-actions-grid">
                    {actions.map((action, index) => (
                        <div
                            className={`dashboard-action-card card-${action.color}`}
                            key={action.title}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="action-card-top">
                                <span className="action-tag">
                                    {action.tag}
                                </span>

                                <span className="action-number">
                                    0{index + 1}
                                </span>
                            </div>

                            <div className="dashboard-action-icon">
                                {action.icon}
                            </div>

                            <h3>{action.title}</h3>

                            <p>{action.description}</p>

                            <button
                                className="action-card-button"
                                onClick={() => navigate(action.path)}
                            >
                                {action.button}
                                <span>↗</span>
                            </button>

                            <div className="card-decoration"></div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="dashboard-bottom">

                <div className="bottom-illustration">
                    <span className="bottom-star star-one">✦</span>
                    <span className="bottom-star star-two">✧</span>
                    <div className="bottom-robot">👾</div>
                </div>

                <div className="bottom-content">
                    <span className="section-eyebrow">
                        GROW TOGETHER
                    </span>

                    <h2>Code. Learn. Improve. Repeat.</h2>

                    <p>
                        Great developers are made by learning every day.
                        Review code, exchange ideas and become better
                        with every contribution.
                    </p>
                </div>

                <button
                    className="bottom-explore-btn"
                    onClick={() => navigate("/explore-code")}
                >
                    Start Exploring <span>→</span>
                </button>

            </section>

            <div className="dashboard-footer-note">
                Made for developers, by the love of coding <span>💚</span>
            </div>

        </div>
    );
}

export default Dashboard;
