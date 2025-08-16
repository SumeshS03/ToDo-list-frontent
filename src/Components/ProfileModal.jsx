// src/Components/ProfileModal.jsx
import React from "react";
import { Modal } from "react-bootstrap";
import { Input,Button } from "antd";
import { useState } from "react";
import { loginuser } from "../apifunctions/User";

const ProfileModal = ({ show, onClose, onSwitchToRegister }) => {
  
  const [formData, setFormData] = useState({
      username: "",
      password: "",
    });

   const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };




//handle summit 
  const handleSubmit = async (e) => {
    e.preventDefault();
  
   
  
    try {
      const res = await loginuser({
        username: formData.username,
        password: formData.password,
      });
  
      
  
      // Axios response data is usually in res.data
      if (res && res.token) {
        alert(res.message); // "User registered successfully"
        onClose(); // close modal
        localStorage.setItem("token", res.token); // store JWT token
        setFormData({ username: "", password: "", confirmPassword: "" });
        window.location.reload();
      } else {
        alert(res.message || "Registration failed");
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Registration failed");
    }
  };
  

  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Login</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleSubmit}>
  <div className="mb-3">
    <label className="form-label">Username</label>
    <Input
      name="username"
      placeholder="Enter your username"
      value={formData.username}
      onChange={handleChange}
      required
    />
  </div>

  <div className="mb-3">
    <label className="form-label">Password</label>
    <Input.Password
      name="password"
      placeholder="Enter your password"
      value={formData.password}
      onChange={handleChange}
      required
    />
  </div>

  <div className="mb-3">
    <Button type="primary" htmlType="submit" block>
      Login now
    </Button>
  </div>
</form>

        <p style={{ marginTop: "10px" }}>
          Don’t have an account?{" "}
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={onSwitchToRegister}  // 👈 call parent to switch
          >
            Register now
          </span>
        </p>
      </Modal.Body>
    </Modal>
  );
};

export default ProfileModal;
