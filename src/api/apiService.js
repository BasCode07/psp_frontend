const API_BASE = "http://localhost:4000";

async function request(path, opts = {}) {
    const res = await fetch(API_BASE + path, {
        credentials: "include",
        headers: { "Content-Type": "application/json", ...(opts.headers || {}) },
        ...opts
    });

    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch (err) { data = text; }

    if (!res.ok) {
        const error = (data && (data.error || data.message)) || res.statusText;
        throw new Error(error);
    }
    return data;
}

export default { request, API_BASE };
