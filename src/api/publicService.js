import api from "./apiService";

export default {
    services() {
        return api.request("/api/public/services");
    },
    info() {
        return api.request("/api/public/info");
    }
};
