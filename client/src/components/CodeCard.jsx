
import { useNavigate } from "react-router-dom";
import "./CodeCard.css";

function CodeCard({ code }) {
    const navigate = useNavigate();

    return (
        <div className="code-card">
            <div className="code-card-header">
                <span className="code-language">
                    {code.language}
                </span>
                <span className="code-date">
                    {code.createdAt
                        ? new Date(code.createdAt).toLocaleDateString()
                        : ""}
                </span>
            </div>

            <h3>{code.title}</h3>

            <p className="code-description">
                {code.description || "No description available."}
            </p>

            <div className="code-tags">
                {code.tags?.map((tag, index) => (
                    <span key={index}>{tag}</span>
                ))}
            </div>

            <div className="code-card-footer">
                <span>
                    By {code.author?.name || "Unknown"}
                </span>

                <button
                    onClick={() => navigate(`/code/${code._id}`)}
                >
                    View Code
                </button>
            </div>
        </div>
    );
}

export default CodeCard;
