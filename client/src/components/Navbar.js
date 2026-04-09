import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, User, LogOut, LogIn, UserPlus, Heart } from "lucide-react";

function Navbar({ user, logout }) {
  return (
    <motion.nav 
      className="navbar"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="nav-content">
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Link to="/" className="logo">
            <Heart className="inline-block w-6 h-6 mr-2" />
            MicroBlog
          </Link>
        </motion.div>

        <div className="nav-links">
          {user ? (
            <>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/feed" className="nav-link">
                  <Home className="inline-block w-4 h-4 mr-1" />
                  Feed
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to={`/profile/${user.username}`} className="nav-link">
                  <User className="inline-block w-4 h-4 mr-1" />
                  Profile
                </Link>
              </motion.div>
              <motion.button
                onClick={logout}
                className="btn btn-secondary btn-small"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <LogOut className="inline-block w-4 h-4 mr-1" />
                Logout
              </motion.button>
            </>
          ) : (
            <>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/login" className="nav-link">
                  <LogIn className="inline-block w-4 h-4 mr-1" />
                  Login
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/register" className="nav-link">
                  <UserPlus className="inline-block w-4 h-4 mr-1" />
                  Register
                </Link>
              </motion.div>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
}

export default Navbar;
