import React, { useState } from "react";
import SidebarAdmin from "../../components/SidebarAdmin";
import "./ManagePosts.css";

const ManagePosts: React.FC = () => {
  const [posts] = useState([
    { id: 1, title: "A Productive Day", status: "Public" },
    { id: 2, title: "Overthinking Everything", status: "Private" },
  ]);

  return (
    <div className="admin-layout">
      <SidebarAdmin />
      <div className="admin-content">
        <h2>Manage Posts</h2>
        <table className="post-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((p) => (
              <tr key={p.id}>
                <td>{p.title}</td>
                <td>{p.status}</td>
                <td>
                  <button className="btn-edit">Edit</button>
                  <button className="btn-delete">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManagePosts;
