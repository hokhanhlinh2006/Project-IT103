import React from "react";
import { Link } from "react-router-dom";
import "./MyPosts.css";

const MyPosts: React.FC = () => {
  const myPosts = [
    { id: 1, title: "Overthinking Everything", status: "Public" },
    { id: 2, title: "Javascript frameworks", status: "Private" }
  ];

  return (
    <div className="myposts">
      <h2>My Posts</h2>
      <Link to="/article/new" className="btn">Add New Article</Link>
      <ul>
        {myPosts.map((p) => (
          <li key={p.id}>
            <span>{p.title}</span> - <span>{p.status}</span>
            <Link to={`/article/${p.id}`}> View</Link>
            <Link to={`/article/edit/${p.id}`}> Edit</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default MyPosts;
