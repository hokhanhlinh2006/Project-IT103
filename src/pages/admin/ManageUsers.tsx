import React, { useState } from "react";
import SidebarAdmin from "../../components/SidebarAdmin";
import "./ManageUsers.css";

const ManageUsers: React.FC = () => {
  const [users] = useState([
    { id: 1, name: "Olivia", email: "olivia@gmail.com", status: "Active" },
    { id: 2, name: "Phoenix", email: "phoenix@gmail.com", status: "Active" },
    { id: 3, name: "Liam", email: "liam@gmail.com", status: "Blocked" },
  ]);

  return (
    <div className="admin-layout">
      <SidebarAdmin />
      <div className="admin-content">
        <h2>Manage Users</h2>
        <table className="user-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.status}</td>
                <td>
                  <button className="btn-block">Block</button>
                  <button className="btn-unblock">Unblock</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageUsers;
