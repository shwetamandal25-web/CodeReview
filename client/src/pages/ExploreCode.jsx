
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllCodes } from "../services/codeApi";
import "./ExploreCode.css";

function ExploreCode() {
    const navigate = useNavigate();

    const [codes, setCodes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchCodes() {
            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            try {
                const data = await getAllCodes();
                setCodes(Array.isArray(data) ? data : data.codes || []);
            } catch (error) {
                setError(error.message || "Unable to load code submissions");
            } finally {
                setLoading(false);
            }
        }

        fetchCodes();
    }, [navigate]);

    if (loading) {
        return (
            <div className="explore-container explore-loading-screen">
                <div className="explore-loader">
                    <div className="explore-loader-icon">{"</>"}</div>
                    <div className="explore-spinner"></div>
                    <h2>Exploring the code universe...</h2>
                    <p>Finding amazing projects for you.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="explore-container">
            <div className="explore-glow explore-glow-blue"></div>
            <div className="explore-glow explore-glow-green"></div>

            <div className="explore-content">

                <div className="explore-header">
                    <div className="explore-heading-content">
                        <span className="explore-eyebrow">✦ DEVELOPER COMMUNITY</span>
                        <h1>Explore <span>Code.</span></h1>
                        <p>
                            Discover projects, learn new things and get inspired
                            by code shared by other developers.
                        </p>
                    </div>

                    <button
                        className="explore-submit-button"
                        onClick={() => navigate("/submit-code")}
                    >
                        <span>＋</span> Submit Your Code
                    </button>
                </div>

                <div className="explore-stats">
                    <div className="explore-stat-card">
                        <div className="explore-stat-icon stat-blue">{"</>"}</div>
                        <div>
                            <strong>{codes.length}</strong>
                            <span>Code Submissions</span>
                        </div>
                    </div>

                    <div className="explore-stat-card">
                        <div className="explore-stat-icon stat-green">✦</div>
                        <div>
                            <strong>Community</strong>
                            <span>Learn & Grow Together</span>
                        </div>
                    </div>

                    <div className="explore-stat-card">
                        <div className="explore-stat-icon stat-cyan">{"{ }"}</div>
                        <div>
                            <strong>Discover</strong>
                            <span>Explore New Ideas</span>
                        </div>
                    </div>
                </div>

                <div className="explore-section-heading">
                    <div>
                        <h2>Community Projects</h2>
                        <p>Check out what other developers are building.</p>
                    </div>
                    <span className="explore-project-count">
                        {codes.length} {codes.length === 1 ? "PROJECT" : "PROJECTS"}
                    </span>
                </div>

                {error && (
                    <div className="explore-error">
                        <span>⚠</span>
                        <p>{error}</p>
                    </div>
                )}

                {!error && codes.length === 0 && (
                    <div className="empty-codes">
                        <div className="empty-code-icon">{"</>"}</div>
                        <h2>No Code Submissions Yet</h2>
                        <p>
                            Looks like this space is waiting for its first project.
                            Be the first to share something awesome!
                        </p>
                        <button onClick={() => navigate("/submit-code")}>
                            Share Your First Code <span>→</span>
                        </button>
                    </div>
                )}

                <div className="code-grid">
                    {codes.map((item, index) => (
                        <div
                            className="code-card"
                            key={item._id}
                            style={{ animationDelay: `${index * 0.08}s` }}
                        >
                            <div className="code-card-top">
                                <div className="code-card-symbol">{"</>"}</div>
                                <span className="language-badge">
                                    {item.language}
                                </span>
                            </div>

                            <div className="code-card-body">
                                <h2>{item.title}</h2>

                                <p className="code-description">
                                    {item.description || "No description available."}
                                </p>
                            </div>

                            <div className="code-author">
                                <div className="code-author-avatar">
                                    {(item.author?.name || "U").charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <span>SUBMITTED BY</span>
                                    <strong>
                                        {item.author?.name || "Unknown Student"}
                                    </strong>
                                </div>
                            </div>

                            {item.tags?.length > 0 && (
                                <div className="code-tags">
                                    {item.tags.map((tag, index) => (
                                        <span key={index}>#{tag}</span>
                                    ))}
                                </div>
                            )}

                            <button
                                className="view-code-button"
                                onClick={() => navigate(`/code/${item._id}`)}
                            >
                                Explore Project <span>→</span>
                            </button>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default ExploreCode;
