import React from "react";
import { Link } from "react-router-dom";
import "./SidebarAdmin.css";

const SidebarAdmin: React.FC = () => {
  return (
    <aside className="sidebar-admin">
      <h3>Admin Menu</h3>
      <ul>
        <li><Link to="/admin/users">Manage Users</Link></li>
        <li><Link to="/admin/posts">Manage Posts</Link></li>
        <li><Link to="/admin/categories">Manage Categories</Link></li>
        <li><Link to="/login">Logout</Link></li>
      </ul>
    </aside>
  );
};
export default SidebarAdmin;
