const API_URL = "http://localhost:8080";

export const request = async <T>(
    endpoint: string,
    options?: RequestInit,
) : Promise<T> => {
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
        },
    });

    if (!response.ok) {
        throw new Error(response.statusText || "Request failed");
    }

    return response.json();
};

export const api = {
    get: <T>(url: string) => request<T>(url),
    post: <T>(url: string, data: unknown) =>
        request<T>(url, { method: "POST", body: JSON.stringify(data) }),
    put: <T>(url: string, data: unknown) =>
        request<T>(url, { method: "PUT", body: JSON.stringify(data) }),
    delete: <T>(url: string) => request<T>(url, { method: "DELETE" }),
    patch: <T>(url: string) => request<T>(url, { method: "PATCH" })
}