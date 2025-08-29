import React, { useState } from 'react';
import {useNavigate } from 'react-router-dom'; 



function Login() {
  const [form, setForm] = useState({
    username: '',
    role: '',
    mobile: '',
    enteredOtp: ''
  });

  const [generatedOtp, setGeneratedOtp] = useState('');
  const [errors, setErrors] = useState({});
  
    const nav = useNavigate();


  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors((prevErrors) => ({ ...prevErrors, [name]: '' }));
  };

  const generateOtp = () => {
    if (form.mobile.length !== 10 || !/^\d{10}$/.test(form.mobile)) {
      setErrors({ mobile: "Invalid! Enter a valid 10-digit number" });
      return;
    }

    const otp = Math.floor(1000 + Math.random() * 9000);
    setGeneratedOtp(otp.toString());
    alert(`Your OTP is: ${otp}`);
    setErrors({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!form.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!form.role) {
      newErrors.role = "Please select a role";
    }

    if (!form.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (form.mobile.length !== 10 || !/^\d{10}$/.test(form.mobile)) {
      newErrors.mobile = "Enter a valid 10-digit number";
    }

    if (!form.enteredOtp.trim()) {
      newErrors.enteredOtp = "Please enter the OTP";
    } else if (form.enteredOtp !== generatedOtp) {
      newErrors.enteredOtp = "Invalid OTP. Please try again.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
      
    }

    const user = {
      username: form.username,
      role: form.role,
      mobile: form.mobile
    };

    localStorage.setItem('loggedinUser', JSON.stringify(user));
    alert(`Welcome ${form.role.toUpperCase()}`);
      nav('/');

  };

  return (
    <div className="login">
      <h2>Login</h2>
      <form className="login-form" onSubmit={handleSubmit}>

        {/* Username */}
        <label htmlFor="username">Username:</label>
        <input
          type="text"
          id="username"
          name="username"
          placeholder="Enter username"
          value={form.username}
          onChange={handleChange}
        />
        {errors.username && <p className="error-text">{errors.username}</p>}

        {/* Role */}
        <label htmlFor="role">Role:</label>
        <select
          id="role"
          name="role"
          value={form.role}
          onChange={handleChange}
        >
          <option value="">Select Role</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>
        {errors.role && <p className="error-text">{errors.role}</p>}

        {/* Mobile */}
        <label htmlFor="mobile">Mobile Number:</label>
        <input
          type="tel"
          id="mobile"
          name="mobile"
          placeholder="Enter mobile number"
          value={form.mobile}
          onChange={handleChange}
          maxLength="10"
        />
        {errors.mobile && <p className="error-text">{errors.mobile}</p>}

        {/* Generate OTP */}
        <button type="button" onClick={generateOtp} className="btn">
          Generate OTP
        </button>

        {/* OTP */}
        <label htmlFor="enteredOtp">Enter OTP:</label>
        <input
          type="text"
          id="enteredOtp"
          name="enteredOtp"
          placeholder="Enter OTP"
          value={form.enteredOtp}
          onChange={handleChange}
          maxLength="4"
        />
        {errors.enteredOtp && <p className="error-text">{errors.enteredOtp}</p>}

       <button type="submit" className="btn">Login</button>
      </form>
    </div>
  );
}

export default Login;
