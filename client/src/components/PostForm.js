import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Sparkles } from "lucide-react";

function PostForm({ onPostCreated, user }) {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content.trim()) {
      setError("Please write something!");
      return;
    }

    if (content.length > 280) {
      setError("Post is too long! Maximum 280 characters.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const token = localStorage.getItem("token");
      const response = await fetch("/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content }),
      });

      if (response.ok) {
        const newPost = await response.json();
        setContent("");
        onPostCreated(newPost);
      } else {
        const errorData = await response.json();
        setError(errorData.message || "Failed to create post");
      }
    } catch (error) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <motion.div 
      className="card"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <div className="relative">
            <textarea
              className="form-textarea"
              placeholder="Share your thoughts with the world... â¨"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              maxLength={280}
              disabled={loading}
              style={{ paddingRight: "3rem" }}
            />
            <motion.div
              className="absolute right-3 top-3"
              animate={{ rotate: content.length > 0 ? 360 : 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <Sparkles className="w-5 h-5 text-pink-500 opacity-50" />
            </motion.div>
          </div>
          <motion.div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: "0.5rem",
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <motion.small 
              style={{ 
                color: content.length > 280 ? "#ff6b6b" : content.length > 240 ? "#f5576c" : "#9ca3af",
                fontWeight: content.length > 280 ? "600" : "400"
              }}
              animate={{ scale: content.length > 280 ? [1, 1.1, 1] : 1 }}
              transition={{ duration: 0.3 }}
            >
              {content.length}/280
            </motion.small>
            <motion.button
              type="submit"
              className="btn btn-primary btn-small"
              disabled={loading || !content.trim()}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={content.trim() ? { scale: [1, 1.02, 1] } : { scale: 1 }}
              transition={{ duration: 2, repeat: content.trim() ? Infinity : 0 }}
            >
              {loading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Send className="inline-block w-4 h-4 mr-1" />
                  </motion.div>
                  Posting...
                </>
              ) : (
                <>
                  <Send className="inline-block w-4 h-4 mr-1" />
                  Post
                </>
              )}
            </motion.button>
          </motion.div>
        </div>
        {error && (
          <motion.div 
            className="error-message"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            {error}
          </motion.div>
        )}
      </form>
    </motion.div>
  );
}

export default PostForm;
