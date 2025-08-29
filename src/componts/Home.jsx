import React, { useEffect, useState } from 'react';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { FaCircleArrowRight } from "react-icons/fa6";
import { useNavigate, useLocation } from 'react-router-dom';

function Home() {
  const [localPosts, setLocalPosts] = useState([]);
  const [apiPosts, setApiPosts] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editPost, setEditPost] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', body: '', image: '' });
  const [loggedInUser, setLoggedInUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Load posts and user
  useEffect(() => {
    const storedPosts = JSON.parse(localStorage.getItem('posts')) || [];
    const user = JSON.parse(localStorage.getItem('loggedinUser'));
    setLocalPosts(storedPosts);
    setLoggedInUser(user);
  }, [location]);

  // Load external API posts
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(data => setApiPosts(data.slice(0, 10)))
      .catch(err => console.error("API fetch error:", err));
  }, []);

  const handleDelete = (id) => {
    const updatedPosts = localPosts.filter(post => post.id !== id);
    localStorage.setItem('posts', JSON.stringify(updatedPosts));
    setLocalPosts(updatedPosts);
  };

  const openEditModal = (post) => {
    setEditPost(post);
    setEditForm({
      title: post.title,
      body: post.body,
      image: post.image || ''
    });
  };

  const closeModal = () => {
    setEditPost(null);
    setEditForm({ title: '', body: '', image: '' });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setEditForm(prev => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleEditSubmit = () => {
    const updatedPosts = localPosts.map(post =>
      post.id === editPost.id
        ? { ...post, title: editForm.title, body: editForm.body, image: editForm.image }
        : post
    );

    try {
      localStorage.setItem('posts', JSON.stringify(updatedPosts));
      setLocalPosts(updatedPosts);
      closeModal();
    } catch (error) {
      console.error('Storage error:', error);
      alert("Failed to save changes. Possibly due to storage limits.");
    }
  };

  const filteredApiPosts = apiPosts.filter(post =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="home-container">
      <h2 className="main-heading">
        {activeTab === 'all' ? 'All Posts' : 'Explore Posts'}
      </h2>

      <div className="menu">
        <button className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`} onClick={() => setActiveTab('all')}>
          All Post
        </button>
        <button className={`tab-btn ${activeTab === 'explore' ? 'active' : ''}`} onClick={() => setActiveTab('explore')}>
          Explore Post
        </button>
      </div>

      {activeTab === 'all' ? (
        localPosts.length === 0 ? (
          <p className="message">No posts available.</p>
        ) : (
          <div className="card-row">
            {localPosts.map((post) => (
              <div key={post.id} className="card">
                {post.image && (
                  <img
                    src={post.image}
                    alt="Post"
                    className="post-image"
                    style={{ maxWidth: '100%', maxHeight: '200px', objectFit: 'cover' }}
                  />
                )}
                <div className="card-content">
                  <h3>{post.title}</h3>
                  <p>{post.body}</p>
                </div>
                <div className="card-actions">
                  {loggedInUser?.role === 'admin' && (
                    <>
                      <button className="icon-btn" onClick={() => openEditModal(post)}><FaEdit /></button>
                      <button className="icon-btn" onClick={() => handleDelete(post.id)}><MdDelete /></button>
                    </>
                  )}
                  <button className="icon-btn" onClick={() => navigate(`/post/${post.id}`)}>
                    <FaCircleArrowRight />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )
      ) : (
        <div className="explore-post">
          <input
            type="text"
            placeholder="🔍 Search by title..."
            className="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="card-row">
            {filteredApiPosts.length === 0 ? (
              <p className="message">No posts found.</p>
            ) : (
              filteredApiPosts.map((post) => (
                <div key={post.id} className="post-card">
                  <h3>{post.title}</h3>
                  <p>{post.body.length > 120 ? post.body.slice(0, 120) + '...' : post.body}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {editPost && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Edit Post</h3>
            <label>Title:</label>
            <input
              type="text"
              name="title"
              value={editForm.title}
              onChange={handleEditChange}
            />
            <label>Description:</label>
            <textarea
              name="body"
              rows="5"
              value={editForm.body}
              onChange={handleEditChange}
            />
            <label>Update Image:</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
            />
            {editForm.image && (
              <img
                src={editForm.image}
                alt="Preview"
                className="preview-image"
                style={{ maxWidth: '100%', marginTop: '10px' }}
              />
            )}
            <div className="modal-actions">
              <button onClick={handleEditSubmit}>Save</button>
              <button onClick={closeModal}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
