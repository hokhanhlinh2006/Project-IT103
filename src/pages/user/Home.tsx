import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home: React.FC = () => {
  // demo dữ liệu
  const posts = [
    { id: 1, title: "A Productive Day at Work", category: "Daily Journal", content: "Hôm nay mình..." },
    { id: 2, title: "My First Job Interview Experience", category: "Work & Career", content: "Trải nghiệm đầu tiên..." }
  ];

  return (
    <div className="home">
      <h2>Recent blog posts</h2>
      <div className="post-list">
        {posts.map((p) => (
          <div key={p.id} className="post-card">
            <h3>{p.title}</h3>
            <p>{p.content.substring(0, 100)}...</p>
            <Link to={`/article/${p.id}`}>Read more</Link>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Home;
