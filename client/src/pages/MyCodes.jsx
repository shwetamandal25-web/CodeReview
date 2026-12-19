
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyCodes } from "../services/codeApi";
import "./MyCodes.css";

function MyCodes() {
    const navigate = useNavigate();

    const [codes, setCodes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!localStorage.getItem("token")) {
            navigate("/login");
            return;
        }

        async function fetchMyCodes() {
            try {
                const data = await getMyCodes();

                setCodes(
                    Array.isArray(data) ? data : data.codes || []
                );
            } catch (err) {
                setError(
                    err.message || "Unable to load your code submissions."
                );
            } finally {
                setLoading(false);
            }
        }

        fetchMyCodes();
    }, [navigate]);

    return (
        <div className="my-codes-page">
            <div className="my-codes-glow my-codes-glow-blue"></div>
            <div className="my-codes-glow my-codes-glow-green"></div>

            <div className="my-codes-content">

                <div className="my-codes-header">
                    <div>
                        <span className="my-codes-eyebrow">✦ YOUR DEVELOPER SPACE</span>
                        <h1>My <span>Code Submissions</span></h1>
                        <p>
                            All your shared projects in one place.
                            Keep building, learning and growing.
                        </p>
                    </div>

                    <button
                        className="my-codes-create-button"
                        onClick={() => navigate("/submit-code")}
                    >
                        <span>＋</span> Submit New Code
                    </button>
                </div>

                <div className="my-codes-overview">
                    <div className="my-codes-overview-icon">{"</>"}</div>
                    <div className="my-codes-overview-text">
                        <span>YOUR CONTRIBUTIONS</span>
                        <h2>{loading ? "..." : codes.length}</h2>
                        <p>Total code submissions</p>
                    </div>
                    <div className="my-codes-overview-decoration">{"{ }"}</div>
                </div>

                <div className="my-codes-section-heading">
                    <div>
                        <h2>Your Projects</h2>
                        <p>Manage and explore the code you have submitted.</p>
                    </div>
                    {!loading && !error && codes.length > 0 && (
                        <span className="my-codes-count">
                            {codes.length} {codes.length === 1 ? "PROJECT" : "PROJECTS"}
                        </span>
                    )}
                </div>

                {loading ? (
                    <div className="my-codes-message">
                        <div className="my-codes-spinner"></div>
                        <h3>Loading your submissions...</h3>
                        <p>Getting your projects ready.</p>
                    </div>
                ) : error ? (
                    <div className="my-codes-message my-codes-error">
                        <span>⚠</span>
                        <h3>Unable to load submissions</h3>
                        <p>{error}</p>
                    </div>
                ) : codes.length === 0 ? (
                    <div className="my-codes-empty">
                        <div className="my-codes-empty-icon">{"</>"}</div>
                        <h2>Your coding journey starts here!</h2>
                        <p>
                            You haven't submitted any code yet.
                            Share your first project and let the community explore your work.
                        </p>

                        <button onClick={() => navigate("/submit-code")}>
                            Submit Your First Code <span>→</span>
                        </button>
                    </div>
                ) : (
                    <div className="my-codes-list">
                        {codes.map((item, index) => (
                            <div
                                className="my-code-card"
                                key={item._id}
                                style={{ animationDelay: `${index * 0.08}s` }}
                            >
                                <div className="my-code-card-top">
                                    <div className="my-code-icon">{"</>"}</div>
                                    <span className="my-code-language">
                                        {item.language}
                                    </span>
                                </div>

                                <h2>{item.title}</h2>

                                <p className="my-code-description">
                                    {item.description || "No description provided."}
                                </p>

                                {item.tags?.length > 0 && (
                                    <div className="my-code-tags">
                                        {item.tags.map((tag, index) => (
                                            <span key={index}>#{tag}</span>
                                        ))}
                                    </div>
                                )}

                                <div className="my-code-card-footer">
                                    <span className="my-code-card-label">
                                        <span className="my-code-status-dot"></span>
                                        YOUR SUBMISSION
                                    </span>

                                    <button
                                        onClick={() => navigate(`/code/${item._id}`)}
                                    >
                                        View Project <span>→</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </div>
    );
}

export default MyCodes;
