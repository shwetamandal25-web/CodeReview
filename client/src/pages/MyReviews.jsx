
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyReviews } from "../services/reviewApi";
import "./MyReviews.css";

function MyReviews() {
    const navigate = useNavigate();

    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!localStorage.getItem("token")) {
            navigate("/login");
            return;
        }

        async function fetchMyReviews() {
            try {
                const data = await getMyReviews();

                setReviews(
                    Array.isArray(data) ? data : data.reviews || []
                );
            } catch (err) {
                setError(err.message || "Unable to load your reviews.");
            } finally {
                setLoading(false);
            }
        }

        fetchMyReviews();
    }, [navigate]);

    return (
        <div className="my-reviews-page">
            <div className="my-reviews-glow reviews-glow-blue"></div>
            <div className="my-reviews-glow reviews-glow-green"></div>

            <div className="my-reviews-content">

                <div className="my-reviews-header">
                    <div>
                        <span className="my-reviews-eyebrow">✦ YOUR CONTRIBUTIONS</span>
                        <h1>My <span>Reviews</span></h1>
                        <p>
                            Every review helps someone become a better developer.
                            Track all the feedback you've shared.
                        </p>
                    </div>

                    <button
                        className="my-reviews-explore-button"
                        onClick={() => navigate("/explore-code")}
                    >
                        <span>⌕</span> Explore Code
                    </button>
                </div>

                <div className="my-reviews-overview">
                    <div className="my-reviews-overview-icon">✦</div>

                    <div className="my-reviews-overview-text">
                        <span>YOUR COMMUNITY CONTRIBUTIONS</span>
                        <h2>{loading ? "..." : reviews.length}</h2>
                        <p>Total reviews shared</p>
                    </div>

                    <div className="my-reviews-overview-decoration">★★★★★</div>
                </div>

                <div className="my-reviews-section-heading">
                    <div>
                        <h2>Feedback You've Shared</h2>
                        <p>All your reviews and suggestions in one place.</p>
                    </div>

                    {!loading && !error && reviews.length > 0 && (
                        <span className="my-reviews-count">
                            {reviews.length} {reviews.length === 1 ? "REVIEW" : "REVIEWS"}
                        </span>
                    )}
                </div>

                {loading ? (
                    <div className="my-reviews-message">
                        <div className="my-reviews-spinner"></div>
                        <h3>Loading your reviews...</h3>
                        <p>Getting your feedback ready.</p>
                    </div>
                ) : error ? (
                    <div className="my-reviews-message my-reviews-error">
                        <span>⚠</span>
                        <h3>Unable to load reviews</h3>
                        <p>{error}</p>
                    </div>
                ) : reviews.length === 0 ? (
                    <div className="my-reviews-empty">
                        <div className="my-reviews-empty-icon">✦</div>
                        <h2>Your feedback journey starts here!</h2>
                        <p>
                            You haven't reviewed any code submissions yet.
                            Explore projects and help other developers improve.
                        </p>

                        <button onClick={() => navigate("/explore-code")}>
                            Explore Code <span>→</span>
                        </button>
                    </div>
                ) : (
                    <div className="my-reviews-list">
                        {reviews.map((review, index) => {
                            const submission =
                                review.codeSubmission || review.code || {};

                            const rating = Math.min(
                                5,
                                Math.max(0, Number(review.rating) || 0)
                            );

                            return (
                                <div
                                    className="my-review-card"
                                    key={review._id}
                                    style={{ animationDelay: `${index * 0.08}s` }}
                                >
                                    <div className="my-review-card-header">
                                        <div className="my-review-card-label">
                                            <div className="my-review-label-icon">✦</div>
                                            <div>
                                                <span>YOUR CONTRIBUTION</span>
                                                <strong>Code Review</strong>
                                            </div>
                                        </div>

                                        <div className="my-review-rating">
                                            <div className="my-review-stars">
                                                {"★".repeat(rating)}
                                                <span>{"☆".repeat(5 - rating)}</span>
                                            </div>
                                            <small>{rating}/5 Rating</small>
                                        </div>
                                    </div>

                                    <div className="my-review-submission">
                                        <span>REVIEWED PROJECT</span>
                                        <h2>
                                            {submission.title || "Code Submission"}
                                        </h2>
                                    </div>

                                    <div className="my-review-feedback">
                                        <div className="my-review-feedback-heading">
                                            <span className="feedback-icon">✎</span>
                                            <strong>Your Feedback</strong>
                                        </div>
                                        <p>{review.feedback}</p>
                                    </div>

                                    {review.suggestions && (
                                        <div className="my-review-suggestions">
                                            <div className="my-review-suggestions-heading">
                                                <span>✧</span>
                                                <strong>Your Suggestions</strong>
                                            </div>
                                            <p>{review.suggestions}</p>
                                        </div>
                                    )}

                                    {submission._id && (
                                        <div className="my-review-card-footer">
                                            <span>
                                                <span className="review-status-dot"></span>
                                                FEEDBACK SHARED
                                            </span>

                                            <button
                                                onClick={() =>
                                                    navigate(`/code/${submission._id}`)
                                                }
                                            >
                                                View Code Submission <span>→</span>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}

            </div>
        </div>
    );
}

export default MyReviews;
