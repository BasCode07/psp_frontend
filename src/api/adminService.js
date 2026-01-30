import api from "./apiService";

export default {
    getAllUsers() {
        return api.request("/api/admin/users");
    },

    getUser(id) {
        return api.request(`/api/admin/users/${id}`);
    },

    updateUserRole(id, role) {
        return api.request(`/api/admin/users/${id}/role`, {
            method: "PUT",
            body: JSON.stringify({ role })
        });
    },

    deleteUser(id) {
        return api.request(`/api/admin/users/${id}`, { method: "DELETE" });
    }
};
