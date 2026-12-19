
import "./ReviewCard.css";

function ReviewCard({ review }) {
    return (
        <div className="review-card">
            <div className="review-card-header">
                <div>
                    <h3>{review.reviewer?.name || review.user?.name || "Anonymous"}</h3>
                    <p>
                        {review.createdAt
                            ? new Date(review.createdAt).toLocaleDateString()
                            : "Date unavailable"}
                    </p>
                </div>

                <div className="review-card-rating">
                    {"⭐".repeat(Math.max(0, Math.min(5, Number(review.rating) || 0)))}
                    <span>{review.rating || 0}/5</span>
                </div>
            </div>

            <div className="review-card-content">
                <h4>Feedback</h4>
                <p>{review.feedback || "No feedback provided."}</p>

                {review.suggestions && (
                    <>
                        <h4>Suggestions</h4>
                        <p>{review.suggestions}</p>
                    </>
                )}
            </div>
        </div>
    );
}

export default ReviewCard;
