import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function CreatePost() {
  const [form, setForm] = useState({ title: '', body: '', image: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  // Load existing posts from localStorage
  useEffect(() => {
    const storedPosts = JSON.parse(localStorage.getItem('posts')) || [];
    setForm(prev => ({ ...prev, posts: storedPosts }));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setMessage('');
  };

  // Helper function to resize image before storing
  const resizeImage = (file, maxWidth = 400, callback) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = maxWidth / img.width;
        canvas.width = maxWidth;
        canvas.height = img.height * scale;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.7); // Compress to JPEG
        callback(dataUrl);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  // Handle image upload and resize
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file.');
      return;
    }

    resizeImage(file, 400, (resizedImage) => {
      setForm(prev => ({ ...prev, image: resizedImage }));
    });
  };

  const generatePostId = () => {
    return 'POST' + Math.floor(100000 + Math.random() * 900000);
  };

  const handleAddPost = () => {
    const { title, body, image } = form;

    if (!title.trim() || !body.trim()) {
      alert('All fields are required.');
      return;
    }

    const newPost = {
      id: generatePostId(),
      title,
      body,
      image: image || '',
      createdAt: new Date().toISOString()
    };

    try {
      const existingPosts = JSON.parse(localStorage.getItem('posts')) || [];
      const updatedPosts = [...existingPosts, newPost];
      localStorage.setItem('posts', JSON.stringify(updatedPosts));

      setForm({ title: '', body: '', image: '' });
      setMessage('Post added successfully!');
      navigate('/');
    } catch (err) {
      if (err.name === 'QuotaExceededError') {
        alert('Storage limit exceeded. Please delete old posts or reduce image size.');
      } else {
        console.error('Error saving post:', err);
      }
    }
  };

  return (
    <div className="create-post">
      <h2>Create Post</h2>

      <div className="form-group">
        <label htmlFor="title">Title:</label>
        <input
          type="text"
          id="title"
          name="title"
          placeholder="Enter post title"
          value={form.title}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="body">Description:</label>
        <textarea
          id="body"
          name="body"
          placeholder="Enter post description"
          value={form.body}
          onChange={handleChange}
          rows="5"
        />
      </div>

      <div className="form-group">
        <label htmlFor="image">Upload Image:</label>
        <input
          type="file"
          id="image"
          accept="image/*"
          onChange={handleImageUpload}
        />
      </div>

      

      <button type="button" onClick={handleAddPost}>Add Post</button>

      {message && <p className="success">{message}</p>}
    </div>
  );
}

export default CreatePost;
