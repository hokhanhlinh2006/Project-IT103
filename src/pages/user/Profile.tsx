import React, { useState } from "react";
import "./Profile.css";

const Profile: React.FC = () => {
  const [avatar, setAvatar] = useState<string | null>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAvatar(URL.createObjectURL(e.target.files[0]));
    }
  };

  return (
    <div className="profile">
      <h2>User Profile</h2>
      <div className="avatar">
        <img src={avatar || "https://via.placeholder.com/100"} alt="avatar" />
        <input type="file" onChange={handleUpload} />
      </div>
      <div className="info">
        <p><strong>Email:</strong> user@gmail.com</p>
        <p><strong>Name:</strong> John Doe</p>
      </div>
      <button>Change Password</button>
    </div>
  );
};
export default Profile;
