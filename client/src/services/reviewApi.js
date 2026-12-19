
import { apiRequest } from "./api";

export const submitReview = (reviewData) => {
    return apiRequest("/reviews", {
        method: "POST",
        body: JSON.stringify(reviewData)
    });
};

export const getReviewsByCode = (codeId) => {
    return apiRequest(`/reviews/code/${codeId}`);
};

export const getMyReviews = () => {
    return apiRequest("/reviews/my");
};
