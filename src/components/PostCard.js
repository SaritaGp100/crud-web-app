import React from "react";

const PostCard = ({ post, onEdit, onDelete }) => {
  return (
    <div className="card">
        <div className="image-container">
          <img src={post.image} alt="post" />
        </div>
      <h3>{post.title}</h3>
      <p>{post.description}</p>
  <div className="card-buttons">
    <button className="edit-btn" onClick={onEdit}>Edit</button>
    <button className="delete-btn" onClick={onDelete}>Delete</button>
  </div>      
    </div>
  );
};

export default PostCard;