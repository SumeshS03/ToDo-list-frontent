// src/Components/RegisterModal.jsx
import React,{useState} from "react";
import { Modal } from "react-bootstrap";
import { Button, Input } from "antd";
import { userRegister } from "../apifunctions/User";

const RegisterModal = ({ show, onClose, onSwitchToLogin }) => {


  const [formData, setFormData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };


    // Handle form submission
const handleSubmit = async (e) => {
  e.preventDefault();

  if (formData.password !== formData.confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  try {
    const res = await userRegister({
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
        <Modal.Title>Register</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label className="form-label">Username</label>
        <Input
          name="username"
          placeholder="Choose a username"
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
        <label className="form-label">Confirm Password</label>
        <Input.Password
          name="confirmPassword"
          placeholder="Confirm your password"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <Button type="primary" htmlType="submit" block>
          Register now
        </Button>
      </div>
    </form>

        <p style={{ marginTop: "10px" }}>
          Already have an account?{" "}
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={onSwitchToLogin}  // 👈 call parent to switch
          >
            Login here
          </span>
        </p>
      </Modal.Body>
    </Modal>
  );
};

export default RegisterModal;
