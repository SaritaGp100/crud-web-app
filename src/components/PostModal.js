import React, { useState, useEffect } from "react";

const PostModal = ({ onClose, onSave, editPost }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (editPost) {
      setTitle(editPost.title);
      setDescription(editPost.description);
      setImage(editPost.image);
    }
  }, [editPost]);

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file.type.match(/image\/(png|jpg|jpeg)/)) {
      alert("Only PNG, JPG, JPEG allowed");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    if (!title || !description || !image) {
      alert("All fields required");
      return;
    }

    onSave({
      id: editPost?.id,
      title,
      description,
      image
    });
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>{editPost ? "Edit Post" : "Add Post"}</h2>

        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" />
        <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" />
        <input type="file" onChange={handleImage} />

        <div style={{ marginTop: "10px" }}>
            <button onClick={handleSubmit}>Save</button>
            <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default PostModal;