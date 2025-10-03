import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

import Home from "../pages/user/Home";
import MyPosts from "../pages/user/MyPosts";
import ArticleForm from "../pages/user/ArticleForm";
import ArticleDetail from "../pages/user/ArticleDetail";
import Profile from "../pages/user/Profile";

import Dashboard from "../pages/admin/Dashboard";
import ManageUsers from "../pages/admin/ManageUsers";
import ManagePosts from "../pages/admin/ManagePosts";
import ManageCategories from "../pages/admin/ManageCategories";

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* User */}
      <Route path="/" element={<Home />} />
      <Route path="/myposts" element={<MyPosts />} />
      <Route path="/article/new" element={<ArticleForm />} />
      <Route path="/article/:id" element={<ArticleDetail />} />
      <Route path="/profile" element={<Profile />} />

      {/* Admin */}
      <Route path="/admin" element={<Dashboard />} />
      <Route path="/admin/users" element={<ManageUsers />} />
      <Route path="/admin/posts" element={<ManagePosts />} />
      <Route path="/admin/categories" element={<ManageCategories />} />
    </Routes>
  );
};
export default AppRoutes;
