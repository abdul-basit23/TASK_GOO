// src/components/Posts.jsx

import { useState, useEffect } from "react";
import { createPost, getAllPosts, getPostById } from "../api/auth";

export default function Posts({ token }) {
  const [tab, setTab] = useState("all"); // "all" | "create" | "single"

  // All posts
  const [posts, setPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(false);
  const [postsError, setPostsError] = useState("");

  // Create post
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [createLoading, setCreateLoading] = useState(false);
  const [createError, setCreateError] = useState("");
  const [createSuccess, setCreateSuccess] = useState("");

  // Get by ID
  const [searchId, setSearchId] = useState("");
  const [foundPost, setFoundPost] = useState(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState("");

  // Load all posts when tab is "all"
  useEffect(() => {
    if (tab === "all") fetchPosts();
  }, [tab]);

  const fetchPosts = async () => {
    setLoadingPosts(true);
    setPostsError("");
    try {
      const data = await getAllPosts();
      setPosts(data.data || []);
    } catch (err) {
      setPostsError(err.message);
    } finally {
      setLoadingPosts(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setCreateError("");
    setCreateSuccess("");
    if (!subject || !body) {
      setCreateError("Subject and body are required.");
      return;
    }
    setCreateLoading(true);
    try {
      await createPost(token, subject, body);
      setCreateSuccess("Post created successfully!");
      setSubject("");
      setBody("");
    } catch (err) {
      setCreateError(err.message);
    } finally {
      setCreateLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setSearchError("");
    setFoundPost(null);
    if (!searchId) {
      setSearchError("Please enter a post ID.");
      return;
    }
    setSearchLoading(true);
    try {
      const data = await getPostById(searchId);
      setFoundPost(data.data);
    } catch (err) {
      setSearchError(err.message);
    } finally {
      setSearchLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="logo">
        <div className="logo-icon">📝</div>
        <div>
          <h1 className="logo-title">Posts</h1>
          <p className="logo-sub">Create & browse posts</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs" style={{ marginBottom: "1.5rem" }}>
        <button
          className={`tab ${tab === "all" ? "active" : ""}`}
          onClick={() => setTab("all")}
        >
          All Posts
        </button>
        <button
          className={`tab ${tab === "create" ? "active" : ""}`}
          onClick={() => setTab("create")}
        >
          Create
        </button>
        <button
          className={`tab ${tab === "single" ? "active" : ""}`}
          onClick={() => setTab("single")}
        >
          Find by ID
        </button>
      </div>

      {/* ── ALL POSTS ── */}
      {tab === "all" && (
        <div>
          {loadingPosts && <p style={{ color: "#6b7280", fontSize: 14 }}>Loading posts...</p>}
          {postsError && <div className="alert alert-error">{postsError}</div>}
          {!loadingPosts && posts.length === 0 && (
            <p style={{ color: "#6b7280", fontSize: 14, textAlign: "center", padding: "1rem 0" }}>
              No posts yet. Be the first to create one!
            </p>
          )}
          <div className="posts-list">
            {posts.map((post) => (
              <div key={post.id} className="post-card">
                <div className="post-header">
                  <span className="post-subject">{post.subject}</span>
                  <span className="post-id">#{post.id}</span>
                </div>
                <p className="post-body">{post.body}</p>
                <div className="post-footer">
                  <span className="post-submitter">👤 {post.submitter}</span>
                  <span className="post-date">
                    {new Date(post.CreatedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
          {posts.length > 0 && (
            <button className="btn btn-secondary" onClick={fetchPosts} style={{ marginTop: "1rem" }}>
              Refresh
            </button>
          )}
        </div>
      )}

      {/* ── CREATE POST ── */}
      {tab === "create" && (
        <form onSubmit={handleCreate}>
          {createError && <div className="alert alert-error">{createError}</div>}
          {createSuccess && <div className="alert alert-success">{createSuccess}</div>}
          <div className="field">
            <label>Subject</label>
            <input
              type="text"
              placeholder="Post subject..."
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>
          <div className="field">
            <label>Body</label>
            <textarea
              placeholder="Write your post..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={5}
              style={{
                width: "100%",
                padding: "9px 12px",
                fontSize: "14px",
                border: "1px solid #d1d5db",
                borderRadius: "8px",
                outline: "none",
                resize: "vertical",
                fontFamily: "inherit",
              }}
            />
          </div>
          <button className="btn btn-primary" type="submit" disabled={createLoading}>
            {createLoading ? "Posting..." : "Create Post"}
          </button>
        </form>
      )}

      {/* ── GET BY ID ── */}
      {tab === "single" && (
        <div>
          {searchError && <div className="alert alert-error">{searchError}</div>}
          <form onSubmit={handleSearch} style={{ display: "flex", gap: "8px", marginBottom: "1rem" }}>
            <div className="field" style={{ flex: 1, marginBottom: 0 }}>
              <label>Post ID</label>
              <input
                type="number"
                placeholder="Enter post ID..."
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
              />
            </div>
            <button
              className="btn btn-primary"
              type="submit"
              disabled={searchLoading}
              style={{ width: "auto", padding: "9px 20px", alignSelf: "flex-end" }}
            >
              {searchLoading ? "..." : "Find"}
            </button>
          </form>

          {foundPost && (
            <div className="post-card">
              <div className="post-header">
                <span className="post-subject">{foundPost.subject}</span>
                <span className="post-id">#{foundPost.id}</span>
              </div>
              <p className="post-body">{foundPost.body}</p>
              <div className="post-footer">
                <span className="post-submitter">👤 {foundPost.submitter}</span>
                <span className="post-date">
                  {new Date(foundPost.CreatedAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
