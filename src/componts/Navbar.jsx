import React, { useState, useEffect } from 'react';
import { FaBloggerB } from "react-icons/fa";
import { NavLink, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('loggedinUser'));
    if (user) {
      setUserRole(user.role); // will be 'admin' or 'user'
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('loggedinUser'); // clear login info
    setShowLogoutModal(false);
    navigate('/login');
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo"><FaBloggerB /><span>MYBLOG</span></div>
        <ul className="navbar-menu">
          <NavLink to='/' className='menu'>HOME</NavLink>

          {/* ✅ Show ADD POST only for admin */}
          {userRole === 'admin' && (
            <NavLink to='/postdata' className='menu'>ADD POST</NavLink>
          )}
        </ul>
        
        <button className="logout-button" onClick={() => setShowLogoutModal(true)}>Logout</button>
      </nav>

      {/* ✅ Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Are you sure you want to logout?</h3>
            <div className="modal-actions">
              <button className="confirm-btn" onClick={handleLogout}>Logout</button>
              <button className="cancel-btn" onClick={() => setShowLogoutModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
