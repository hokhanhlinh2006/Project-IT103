import React, { useState } from "react";
import "./ArticleDetail.css";

const ArticleDetail: React.FC = () => {
  const [comments, setComments] = useState<string[]>(["Bài viết rất hay!"]);
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (text.trim()) {
      setComments([...comments, text]);
      setText("");
    }
  };

  return (
    <div className="article-detail">
      <h2>A Productive Day at Work</h2>
      <p>Today was a really productive day...</p>
      <h3>Comments</h3>
      <ul>
        {comments.map((c, i) => (
          <li key={i}>
            {c} <button onClick={() => setComments(comments.filter((_, idx) => idx !== i))}>Delete</button>
          </li>
        ))}
      </ul>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a comment..." />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};
export default ArticleDetail;
