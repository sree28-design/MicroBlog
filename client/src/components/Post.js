import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Edit, Trash2, Send, X, MoreHorizontal } from "lucide-react";

function Post({ post, currentUser, onPostUpdate, onPostDelete }) {
  const [isLiked, setIsLiked] = useState(
    post.likes.some((like) => like._id === currentUser?._id)
  );
  const [likesCount, setLikesCount] = useState(post.likesCount);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(post.content);
  const [loading, setLoading] = useState(false);

  const handleLike = async () => {
    if (!currentUser) return;

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`/api/posts/${post._id}/like`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const updatedPost = await response.json();
        setIsLiked(!isLiked);
        setLikesCount(updatedPost.likesCount);
      }
    } catch (error) {
      console.error("Error liking post:", error);
    }
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`/api/posts/${post._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content: editContent }),
      });

      if (response.ok) {
        const updatedPost = await response.json();
        onPostUpdate(updatedPost);
        setIsEditing(false);
      }
    } catch (error) {
      console.error("Error updating post:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this post?")) {
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`/api/posts/${post._id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        onPostDelete(post._id);
      }
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return (
      date.toLocaleDateString() +
      " " +
      date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    );
  };

  const isAuthor = currentUser && post.author._id === currentUser._id;

  return (
    <motion.div 
      className="post"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="post-header">
        <div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link to={`/profile/${post.author.username}`} className="post-author">
              <MoreHorizontal className="inline-block w-4 h-4 mr-1" />
              @{post.author.username}
            </Link>
          </motion.div>
          <div className="post-date">{formatDate(post.createdAt)}</div>
        </div>
        {isAuthor && (
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <motion.button
              onClick={() => setIsEditing(!isEditing)}
              className="btn btn-secondary btn-small"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Edit className="inline-block w-4 h-4 mr-1" />
              Edit
            </motion.button>
            <motion.button
              onClick={handleDelete}
              className="btn btn-danger btn-small"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Trash2 className="inline-block w-4 h-4 mr-1" />
              Delete
            </motion.button>
          </div>
        )}
      </div>

      {isEditing ? (
        <motion.form 
          onSubmit={handleEdit}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.3 }}
        >
          <div className="form-group">
            <textarea
              className="form-textarea"
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              maxLength={280}
              disabled={loading}
              placeholder="What's on your mind?..."
            />
            <div
              style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}
            >
              <motion.button
                type="submit"
                className="btn btn-primary btn-small"
                disabled={loading}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {loading ? (
                  "Saving..."
                ) : (
                  <>
                    <Send className="inline-block w-4 h-4 mr-1" />
                    Save
                  </>
                )}
              </motion.button>
              <motion.button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setEditContent(post.content);
                }}
                className="btn btn-secondary btn-small"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <X className="inline-block w-4 h-4 mr-1" />
                Cancel
              </motion.button>
            </div>
          </div>
        </motion.form>
      ) : (
        <motion.div 
          className="post-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.3 }}
        >
          {post.content}
        </motion.div>
      )}

      <div className="post-actions">
        <motion.button
          onClick={handleLike}
          className={`like-btn ${isLiked ? "liked" : ""}`}
          disabled={!currentUser}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          animate={isLiked ? { scale: [1, 1.2, 1] } : { scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            animate={isLiked ? { rotate: [0, 10, -10, 0] } : { rotate: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Heart 
              className={`inline-block w-5 h-5 mr-1 ${isLiked ? 'fill-current' : ''}`}
              fill={isLiked ? 'currentColor' : 'none'}
            />
          </motion.div>
          {likesCount}
        </motion.button>
      </div>
    </motion.div>
  );
}

export default Post;
