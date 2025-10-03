import React from "react";
import SidebarAdmin from "../../components/SidebarAdmin";
import "./Dashboard.css";

const Dashboard: React.FC = () => {
  return (
    <div className="admin-layout">
      <SidebarAdmin />
      <div className="admin-content">
        <h2>Admin Dashboard</h2>
        <p>Chào mừng bạn đến trang quản trị</p>
      </div>
    </div>
  );
};
export default Dashboard;
