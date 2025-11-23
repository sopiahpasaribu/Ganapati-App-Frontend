const API = (function () {
  const base = import.meta.env.VITE_API_BASE || "http://localhost:4000";

  async function request(path, opts = {}) {
    const headers = opts.headers || {};
    const token = localStorage.getItem("token");

    if (token) headers["Authorization"] = "Bearer " + token;

    if (opts.body && typeof opts.body === "object" && !(opts.body instanceof FormData)) {
      opts.body = JSON.stringify(opts.body);
      headers["Content-Type"] = "application/json";
    }

    const res = await fetch(base + path, { ...opts, headers });
    const data = await res.json().catch(() => ({}));

    if (!res.ok) throw { status: res.status, data };
    return data;
  }

  return {
    // ========================= AUTH =========================
    register: (u, p) =>
      request("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: { username: u, password: p },
      }),

    login: (u, p) =>
      request("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: { username: u, password: p },
      }),

    logout: () => {
      localStorage.removeItem("token");
    },

    // ========================= POSTS =========================
    createPost: (content, image_url = null) =>
      request("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: { content, image_url },
      }),

    getFeed: (page = 1, limit = 10) =>
      request(`/api/feed?page=${page}&limit=${limit}`),

    updatePost: (id, data) =>
      request(`/api/posts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: data,
      }),

    deletePost: (id) => request(`/api/posts/${id}`, { method: "DELETE" }),

    getPostsByUserId: async (id) => {
      const profile = await request(`/api/users/${id}`);
      return profile.posts || [];
    },

    getMyPosts: () => request("/api/me/posts"),

    // ========================= USERS =========================
    getUsers: () => request("/api/users"),

    searchUsers: (username) =>
      request(`/api/users/search?username=${encodeURIComponent(username)}`),

    getUserById: (id) => request(`/api/users/${id}`),

    // ========================= FOLLOW SYSTEM =========================
    follow: (id) => request(`/api/follow/${id}`, { method: "POST" }),

    unfollow: (id) => request(`/api/follow/${id}`, { method: "DELETE" }),

    getFollowers: () => request("/api/me/followers"),
    getFollowing: () => request("/api/me/following"),

    // ========================= STORIES =========================
    getStories: () => request("/api/stories"),

    getMyStories: () => request("/api/me/stories"),

    createStory: (image_url, caption = "") =>
      request("/api/stories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: { image_url, caption },
      }),

    updateStory: (id, data) =>
      request(`/api/stories/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: { caption: data.caption },
      }),

    deleteStory: (id) => request(`/api/stories/${id}`, { method: "DELETE" }),
    getMyFollowing: () => request("/api/me/following"),

    getStoriesByUserIds: (ids) =>
      request("/api/stories/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: { ids },
      }),

    getStoriesFeed: () => request("/api/me/stories-feed"),

    // ========================= CURRENT USER =========================
    getCurrentUser: () => request("/api/me"),
    getMe: () => request("/api/me"),
  };
})();

export default API;
