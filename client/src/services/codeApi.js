
import { apiRequest } from "./api";

export const submitCode = (codeData) => {
    return apiRequest("/codes", {
        method: "POST",
        body: JSON.stringify(codeData)
    });
};

export const getAllCodes = () => {
    return apiRequest("/codes");
};

export const getMyCodes = () => {
    return apiRequest("/codes/my");
};

export const getCodeById = (id) => {
    return apiRequest(`/codes/${id}`);
};
