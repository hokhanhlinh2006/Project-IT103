import React from "react";
import "./ArticleForm.css";

const ArticleForm: React.FC = () => {
  return (
    <div className="article-form">
      <h2>Add New Article</h2>
      <form>
        <input type="text" placeholder="Title" />
        <input type="text" placeholder="Category" />
        <textarea placeholder="Content"></textarea>
        <label>
          <input type="radio" name="status" /> Public
        </label>
        <label>
          <input type="radio" name="status" /> Private
        </label>
        <input type="file" />
        <button type="submit">Add</button>
      </form>
    </div>
  );
};
export default ArticleForm;
