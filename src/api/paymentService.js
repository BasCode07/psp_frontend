import api from "./apiService";

export default {
    async pay(userId, payload) {
        return api.request(`/api/payments/pay/${userId}`, {
            method: "POST",
            body: JSON.stringify(payload)
        });
    },

    async myPayments() {
        return api.request("/api/payments/my-payments");
    },

    async allPayments() {
        return api.request("/api/payments/all");
    }
};
