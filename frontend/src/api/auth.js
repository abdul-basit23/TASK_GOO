const BASE_URL = "http://localhost:3000";

export async function signup(username, password) {
  const res = await fetch(`${BASE_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Signup failed");
  return data;
}

export async function login(username, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Login failed");
  return data;
}

export async function getProfile(token) {
  const res = await fetch(`${BASE_URL}/user/profile`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to fetch profile");
  return data;
}

// ── Posts ──────────────────────────────────────────

export async function createPost(token, subject, body) {
  const res = await fetch(`${BASE_URL}/posts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ subject, body }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to create post");
  return data;
}

export async function getAllPosts() {
  const res = await fetch(`${BASE_URL}/posts`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to fetch posts");
  return data;
}

export async function getPostById(id) {
  const res = await fetch(`${BASE_URL}/posts/${id}`);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Post not found");
  return data;
}
