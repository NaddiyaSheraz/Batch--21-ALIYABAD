import { useState, useEffect } from "react";
import { useAuth } from "../Context/AuthContext.jsx";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const [selectedFile, setSelectedFile] = useState(null);
  const [profileImage, setProfileImage] = useState(null);
  const [loading, setLoading] = useState(false);

  // Select Profile Image
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        alert("Only JPG, PNG and WEBP images are allowed");
        return;
      }

      if (file.size > 2 * 1024 * 1024) {
        alert("Image size must be less than 2MB");
        return;
      }

      setSelectedFile(file);

      const previewUrl = URL.createObjectURL(file);
      setProfileImage(previewUrl);
    }
  };


const handleUpload = async () => {
  if (!selectedFile) {
    alert("Please select an image first");
    return;
  }

  try {
    setLoading(true);

    const formData = new FormData();
    formData.append("image", selectedFile);

    const response = await api.put(
      "/auth/profile-image",
      formData
    );

    console.log("Upload response:", response.data);

    setUser((prevUser) => ({
      ...prevUser,
      ...response.data.user
    }));

    setProfileImage(response.data.user.profileImage);
    setSelectedFile(null);

    alert("Profile image uploaded successfully!");

  } catch (error) {
    console.error("Upload error:", error);
    console.error("Server response:", error.response?.data);

    alert(
      error.response?.data?.message ||
      "Image upload failed"
    );

  } finally {
    setLoading(false);
  }
};



  // Logout
  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");

      setUser(null);
      navigate("/login");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1>Welcome {user?.name}</h1>

      {/* Profile Image */}
      <div>
        <img
          src={
            profileImage ||
            user?.profileImage ||
            "https://via.placeholder.com/120"
          }
          alt="Profile"
          width="120"
          height="120"
          style={{
            borderRadius: "50%",
            objectFit: "cover"
          }}
        />

        <br />

        <label htmlFor="profileUpload">
          Choose Profile Picture
        </label>

        <input
          type="file"
          id="profileUpload"
          accept="image/png, image/jpeg, image/webp"
          onChange={handleImageChange}
        />

        <br />

        <button
          onClick={handleUpload}
          disabled={!selectedFile || loading}
        >
          {loading ? "Uploading..." : "Upload Image"}
        </button>
      </div>

      <p>Email: {user?.email}</p>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
