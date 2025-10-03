import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="logo">RIKKEI_EDU_BLOG</div>
      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/myposts">My Posts</Link></li>
          <li><Link to="/article/new">Add Article</Link></li>
          <li><Link to="/profile">Profile</Link></li>
          <li><Link to="/login">Login</Link></li>
        </ul>
      </nav>
    </header>
  );
};
export default Header;
