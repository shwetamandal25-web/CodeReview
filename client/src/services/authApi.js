
import { apiRequest } from "./api";

export const registerUser = (userData) => {
    return apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify(userData)
    });
};

export const loginUser = (userData) => {
    return apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(userData)
    });
};

export const getMyProfile = () => {
    return apiRequest("/auth/profile");
};

export const updateMyProfile = (profileData) => {
    return apiRequest("/auth/profile", {
        method: "PUT",
        body: JSON.stringify(profileData)
    });
};
