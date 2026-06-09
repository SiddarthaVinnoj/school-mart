const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

// Fetch-based API client
class APIClient {
  async request(method, endpoint, data = null, headers = {}) {
    const url = `${BASE_URL}${endpoint}`;
    const token = localStorage.getItem("token");

    const config = {
      method,
      headers: {
        "Content-Type": "application/json",
        ...headers,
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    };

    if (data && (method === "POST" || method === "PUT")) {
      // Check if data is FormData (for file uploads)
      if (data instanceof FormData) {
        delete config.headers["Content-Type"]; // Let browser set it
        config.body = data;
      } else {
        config.body = JSON.stringify(data);
      }
    }

    try {
      const response = await fetch(url, config);

      if (response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        if (!window.location.pathname.includes("/login")) {
          window.location.href = "/login";
        }
        throw new Error("Unauthorized");
      }

      let responseData;
      try {
        responseData = await response.json();
      } catch (parseError) {
        console.error('Failed to parse response JSON:', parseError);
        responseData = { message: response.statusText };
      }

      if (!response.ok) {
        const err = new Error(responseData.message || `HTTP ${response.status}`);
        err.response = { status: response.status, data: responseData };
        throw err;
      }

      return { data: responseData, status: response.status };
    } catch (error) {
      console.error('API Request Error:', {
        url,
        method,
        error: error.message,
        response: error.response
      });
      throw error;
    }
  }

  get(endpoint, config = {}) {
    const headers = config.headers || {};
    return this.request("GET", endpoint, null, headers);
  }

  post(endpoint, data, config = {}) {
    const headers = config.headers || {};
    return this.request("POST", endpoint, data, headers);
  }

  put(endpoint, data, config = {}) {
    const headers = config.headers || {};
    return this.request("PUT", endpoint, data, headers);
  }

  delete(endpoint, config = {}) {
    const headers = config.headers || {};
    return this.request("DELETE", endpoint, null, headers);
  }
}

const API = new APIClient();
export default API;
