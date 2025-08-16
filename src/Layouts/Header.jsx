// src/Layout/Header.jsx
import React, { useState } from "react";
import { IoPersonCircleOutline } from "react-icons/io5";
import ProfileModal from "../Components/ProfileModal";
import RegisterModal from "../Components/RegisterModal";
import "./Header.css";

const Header = () => {
  const [showProfile, setShowProfile] = useState(false);   // login modal
  const [showRegister, setShowRegister] = useState(false); // register modal

  return (
    <>
      <nav className="header">
        <a className="logo" href="/todo-list">
          📝 ToDo List
        </a>

        {/* Profile Icon */}
        <div
          className="profile-icon"
          onClick={() => setShowProfile(true)}
          style={{ cursor: "pointer" }}
        >
          <IoPersonCircleOutline size={36} title="Profile" />
        </div>
      </nav>

      {/* Login Modal */}
      <ProfileModal
        show={showProfile}
        onClose={() => setShowProfile(false)}
        onSwitchToRegister={() => {
          setShowProfile(false);  // close login
          setShowRegister(true);  // open register
        }}
      />

      {/* Register Modal */}
      <RegisterModal
        show={showRegister}
        onClose={() => setShowRegister(false)}
        onSwitchToLogin={() => {
          setShowRegister(false); // close register
          setShowProfile(true);   // open login
        }}
      />
    </>
  );
};

export default Header;
