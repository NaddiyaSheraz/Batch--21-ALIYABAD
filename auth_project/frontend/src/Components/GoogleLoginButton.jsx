
import React, { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { useAuth } from "../Context/AuthContext.jsx";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const GoogleLoginButton = () => {
  const [loading, setLoading] = useState(false);
  const { setUser } = useAuth();
  const navigate = useNavigate();

  const handleGoogleSuccess = async (response) => {
    try {
      setLoading(true);

      const result = await axios.post(
        "http://localhost:5000/api/auth/google",
        {
          credential: response.credential,
        }
      );

      if (result.data.success) {
        console.log("GOOGLE USER:", result.data.user);
        console.log("IS NEW USER:", result.data.isNewUser);

        localStorage.setItem("token", result.data.token);
        localStorage.setItem(
          "user",
          JSON.stringify(result.data.user)
        );

        // Update React AuthContext immediately
        setUser(result.data.user);

        navigate("/dashboard", { replace: true });
      }
    } catch (error) {
      console.error(
        "Google Login Failed:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
        "Google login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="google-login">
      {loading ? (
        <p>Signing in...</p>
      ) : (
        <GoogleLogin
          onSuccess={handleGoogleSuccess}
          onError={() => alert("Google Login Failed")}
          theme="outline"
          size="large"
          shape="rectangular"
          text="continue_with"
          width="300"
        />
      )}
    </div>
  );
};

export default GoogleLoginButton;
