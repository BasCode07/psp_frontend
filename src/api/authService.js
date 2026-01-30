import api from "./apiService";

export default {
    async register(payload) {
        return api.request("/api/public/register", {
            method: "POST",
            body: JSON.stringify(payload)
        });
    },

    async login(payload) {
        return api.request("/api/public/login", {
            method: "POST",
            body: JSON.stringify(payload)
        });
    },

    async logout() {
        return api.request("/api/public/logout", { method: "POST" });
    },

    async me() {
        // endpoint your server exposes for session info — ensure exists
        // using /api/public/profile as convention
        try {
            return await api.request("/api/user/profile");
        } catch (err) {
            return { success: false };
        }
    },

    async forgotPassword(email) {
        return api.request("/api/public/forgot-password", {
            method: "POST",
            body: JSON.stringify({ email })
        });
    },

    async resetPassword(token, password) {
        return api.request(`/api/public/reset-password/${token}`, {
            method: "POST",
            body: JSON.stringify({ password })
        });
    }
};
