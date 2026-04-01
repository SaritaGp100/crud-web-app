// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;

import React, { useEffect, useState } from "react";
import { getPosts, savePosts } from "./utils/storage";
import PostCard from "./components/PostCard";
import PostModal from "./components/PostModal";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editPost, setEditPost] = useState(null);

  useEffect(() => {
    setPosts(getPosts());
  }, []);

  const handleSave = (post) => {
    let updatedPosts;

    if (post.id) {
      updatedPosts = posts.map(p => p.id === post.id ? post : p);
    } else {
      post.id = Date.now();
      updatedPosts = [...posts, post];
    }

    setPosts(updatedPosts);
    savePosts(updatedPosts);
    setShowModal(false);
    setEditPost(null);
  };

  const handleDelete = (id) => {
    const updatedPosts = posts.filter(p => p.id !== id);
    setPosts(updatedPosts);
    savePosts(updatedPosts);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Post Manager</h1>
        <button className="add-btn" onClick={() => setShowModal(true)}>+ Add Post</button>
      </div>   
      <div className="grid">
        {posts.map(post => (
          <PostCard
            key={post.id}
            post={post}
            onEdit={() => {
              setEditPost(post);
              setShowModal(true);
            }}
            onDelete={() => handleDelete(post.id)}
          />
        ))}
      </div>

      {showModal && (
        <PostModal
          onClose={() => {
            setShowModal(false);
            setEditPost(null);
          }}
          onSave={handleSave}
          editPost={editPost}
        />
      )}
    </div>
  );
}

export default App;
