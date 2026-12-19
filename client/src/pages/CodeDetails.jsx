
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCodeById } from "../services/codeApi";
import { getReviewsByCode, submitReview } from "../services/reviewApi";
import useAuth from "../hooks/useAuth";
import "./CodeDetails.css";

function CodeDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [code, setCode] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [feedback, setFeedback] = useState("");
    const [rating, setRating] = useState("5");
    const [suggestions, setSuggestions] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    async function fetchCodeDetails() {
        try {
            const data = await getCodeById(id);
            setCode(data);
        } catch (err) {
            setError(err.message || "Unable to load code details.");
        }
    }

    async function fetchReviews() {
        try {
            const data = await getReviewsByCode(id);
            setReviews(
                Array.isArray(data) ? data : data.reviews || []
            );
        } catch (err) {
            setError(err.message || "Unable to load reviews.");
        }
    }

    useEffect(() => {
        if (!localStorage.getItem("token")) {
            navigate("/login");
            return;
        }

        async function loadPage() {
            setLoading(true);
            await Promise.all([
                fetchCodeDetails(),
                fetchReviews()
            ]);
            setLoading(false);
        }

        loadPage();
    }, [id, navigate]);

    async function handleReviewSubmit(e) {
        e.preventDefault();
        setError("");

        if (feedback.trim().length < 10) {
            setError("Feedback must contain at least 10 characters.");
            return;
        }

        try {
            setSubmitting(true);

            const data = await submitReview({
                codeSubmission: id,
                feedback,
                rating: Number(rating),
                suggestions
            });

            setFeedback("");
            setRating("5");
            setSuggestions("");

            await fetchReviews();

            alert(data.message || "Review submitted successfully!");
        } catch (err) {
            setError(err.message || "Unable to submit review.");
        } finally {
            setSubmitting(false);
        }
    }

    if (loading) {
        return (
            <div className="code-details-loading">
                <div className="code-details-spinner"></div>
                <h3>Loading project details...</h3>
                <p>Preparing your code workspace.</p>
            </div>
        );
    }

    if (!code) {
        return (
            <div className="code-details-page">
                <div className="code-details-not-found">
                    <span>⌕</span>
                    <h2>Project not found</h2>
                    <p>{error || "This code submission is unavailable."}</p>

                    <button onClick={() => navigate("/explore-code")}>
                        ← Back to Explore
                    </button>
                </div>
            </div>
        );
    }

    const author = code.author || {};

    const isOwnCode =
        String(author._id || author.id || "") ===
        String(user?.id || user?._id || "");

    return (
        <div className="code-details-page">
            <div className="code-details-glow code-glow-blue"></div>
            <div className="code-details-glow code-glow-green"></div>

            <div className="code-details-content">

                <div className="code-details-topbar">
                    <button
                        className="back-button"
                        onClick={() => navigate("/explore-code")}
                    >
                        <span>←</span> Back to Explore
                    </button>

                    <span className="code-details-breadcrumb">
                        COMMUNITY / PROJECT DETAILS
                    </span>
                </div>

                <div className="code-details-header">
                    <div className="code-header-top">
                        <span className="code-language">
                            <span></span>
                            {code.language || "Code"}
                        </span>

                        <span className="code-project-status">
                            <span></span> COMMUNITY PROJECT
                        </span>
                    </div>

                    <h1>{code.title}</h1>

                    <p className="code-details-description">
                        {code.description}
                    </p>

                    <div className="code-details-meta">
                        <div className="code-details-author">
                            <div className="code-author-avatar">
                                {(author.name || "U").charAt(0).toUpperCase()}
                            </div>

                            <div>
                                <span>SUBMITTED BY</span>
                                <strong>{author.name || "Unknown"}</strong>
                            </div>
                        </div>

                        <div className="code-details-meta-divider"></div>

                        <div className="code-details-review-count">
                            <span>✦</span>
                            <div>
                                <strong>{reviews.length}</strong>
                                <small>{reviews.length === 1 ? "Review" : "Reviews"}</small>
                            </div>
                        </div>
                    </div>

                    {code.tags?.length > 0 && (
                        <div className="code-tags">
                            {code.tags.map((tag, index) => (
                                <span key={`${tag}-${index}`}>{tag}</span>
                            ))}
                        </div>
                    )}
                </div>

                <section className="code-display-section">
                    <div className="code-section-heading">
                        <div>
                            <span className="code-section-eyebrow">SOURCE CODE</span>
                            <h2>Code Workspace</h2>
                        </div>

                        <span className="code-file-label">
                            <span></span> {code.language || "Code"}
                        </span>
                    </div>

                    <div className="code-editor">
                        <div className="code-editor-topbar">
                            <div className="code-editor-dots">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>

                            <span>main.{(code.language || "txt").toLowerCase()}</span>

                            <span className="code-editor-label">READ ONLY</span>
                        </div>

                        <pre>
                            <code>{code.code}</code>
                        </pre>
                    </div>
                </section>

                <section className="reviews-section">
                    <div className="code-section-heading">
                        <div>
                            <span className="code-section-eyebrow">COMMUNITY FEEDBACK</span>
                            <h2>Developer Reviews</h2>
                            <p>See what other developers think about this project.</p>
                        </div>

                        <div className="reviews-count-badge">
                            ✦ {reviews.length} {reviews.length === 1 ? "REVIEW" : "REVIEWS"}
                        </div>
                    </div>

                    {reviews.length === 0 ? (
                        <div className="no-reviews">
                            <div className="no-reviews-icon">✧</div>
                            <h3>No reviews yet</h3>
                            <p>Be the first developer to share feedback on this project.</p>
                        </div>
                    ) : (
                        <div className="reviews-list">
                            {reviews.map((review, index) => {
                                const reviewRating = Math.min(
                                    5,
                                    Math.max(0, Number(review.rating) || 0)
                                );

                                return (
                                    <div
                                        className="review-card"
                                        key={review._id}
                                        style={{ animationDelay: `${index * 0.08}s` }}
                                    >
                                        <div className="review-card-header">
                                            <div className="reviewer-info">
                                                <div className="reviewer-avatar">
                                                    {(review.reviewer?.name || "A")
                                                        .charAt(0)
                                                        .toUpperCase()}
                                                </div>

                                                <div>
                                                    <strong>
                                                        {review.reviewer?.name || "Anonymous"}
                                                    </strong>
                                                    <span>Community Reviewer</span>
                                                </div>
                                            </div>

                                            <div className="review-rating">
                                                <div>
                                                    {"★".repeat(reviewRating)}
                                                    <span>{"☆".repeat(5 - reviewRating)}</span>
                                                </div>
                                                <small>{reviewRating}/5</small>
                                            </div>
                                        </div>

                                        <div className="review-feedback">
                                            <p>{review.feedback}</p>
                                        </div>

                                        {review.suggestions && (
                                            <div className="review-suggestions">
                                                <strong>
                                                    <span>✧</span> Suggestions
                                                </strong>
                                                <p>{review.suggestions}</p>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </section>

                {!isOwnCode && (
                    <section className="write-review-section">
                        <div className="write-review-heading">
                            <div className="write-review-icon">✎</div>
                            <div>
                                <span className="code-section-eyebrow">YOUR OPINION MATTERS</span>
                                <h2>Share Your Feedback</h2>
                                <p>Help this developer improve their work with constructive feedback.</p>
                            </div>
                        </div>

                        <form onSubmit={handleReviewSubmit}>
                            <div className="review-form-rating">
                                <label>Rate this project</label>

                                <select
                                    value={rating}
                                    onChange={(e) => setRating(e.target.value)}
                                >
                                    <option value="5">5 - Excellent</option>
                                    <option value="4">4 - Very Good</option>
                                    <option value="3">3 - Good</option>
                                    <option value="2">2 - Needs Improvement</option>
                                    <option value="1">1 - Poor</option>
                                </select>
                            </div>

                            <div className="review-form-field">
                                <label>Feedback</label>

                                <textarea
                                    value={feedback}
                                    onChange={(e) => setFeedback(e.target.value)}
                                    placeholder="What did you like about this code? Share your thoughts..."
                                    minLength="10"
                                    maxLength="1000"
                                    required
                                />

                                <small>{feedback.length}/1000 characters · Minimum 10 characters</small>
                            </div>

                            <div className="review-form-field">
                                <label>Suggestions <span>(Optional)</span></label>

                                <textarea
                                    value={suggestions}
                                    onChange={(e) => setSuggestions(e.target.value)}
                                    placeholder="What improvements would you suggest?"
                                    maxLength="500"
                                />

                                <small>{suggestions.length}/500 characters</small>
                            </div>

                            {error && (
                                <p className="code-details-error">
                                    <span>⚠</span> {error}
                                </p>
                            )}

                            <button type="submit" disabled={submitting}>
                                {submitting ? "Submitting Review..." : "Submit Review"}
                                {!submitting && <span>→</span>}
                            </button>
                        </form>
                    </section>
                )}

                {isOwnCode && (
                    <div className="own-code-message">
                        <span>✦</span>
                        <div>
                            <strong>This is your project!</strong>
                            <p>You can view community feedback, but you cannot review your own code submission.</p>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}

export default CodeDetails;
