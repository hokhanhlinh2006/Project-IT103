import React, { useState } from "react";
import SidebarAdmin from "../../components/SidebarAdmin";
import "./ManageCategories.css";

const ManageCategories: React.FC = () => {
  const [categories, setCategories] = useState(["Daily Journal", "Work & Career"]);
  const [newCat, setNewCat] = useState("");

  const addCategory = () => {
    if (newCat.trim()) {
      setCategories([...categories, newCat]);
      setNewCat("");
    }
  };

  return (
    <div className="admin-layout">
      <SidebarAdmin />
      <div className="admin-content">
        <h2>Manage Categories</h2>
        <input value={newCat} onChange={(e) => setNewCat(e.target.value)} placeholder="New category" />
        <button onClick={addCategory}>Add</button>
        <ul>
          {categories.map((c, i) => (
            <li key={i}>
              {c} <button>Edit</button> <button>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
export default ManageCategories;
