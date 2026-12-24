
// import React, { useState } from "react";
// import { GoogleLogin } from "@react-oauth/google";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../Context/AuthContext.jsx";

// const GoogleLoginButton = () => {
//   const [loading, setLoading] = useState(false);

//   const navigate = useNavigate();
//   const { setUser } = useAuth();

//   const handleGoogleSuccess = async (response) => {
//     try {
//       setLoading(true);

//       const result = await axios.post(
//         "http://localhost:5000/api/auth/google",
//         {
//           credential: response.credential,
//         }
//       );

//       if (result.data.success) {
//         // Save backend JWT
//         localStorage.setItem("token", result.data.token);

//         // Save correct Google user
//         localStorage.setItem(
//           "user",
//           JSON.stringify(result.data.user)
//         );

//         // Immediately update AuthContext
//         setUser(result.data.user);

//         // Check new or existing user
//         if (result.data.isNewUser) {
//           navigate("/dashboard", { replace: true });
//         } else {
//           navigate("/dashboard", { replace: true });
//         }
//       }
//     } catch (error) {
//       console.error(
//         "Google Login Failed:",
//         error.response?.data || error.message
//       );

//       alert(
//         error.response?.data?.message ||
//         "Google login failed"
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="google-login">
//       {loading ? (
//         <p>Signing in...</p>
//       ) : (
//         <GoogleLogin
//           onSuccess={handleGoogleSuccess}
//           onError={() => alert("Google Login Failed")}
//           theme="outline"
//           size="large"
//           shape="rectangular"
//           text="continue_with"
//           width="300"
//         />
//       )}
//     </div>
//   );
// };

// export default GoogleLoginButton;



import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import api from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const getUser = async () => {
    try {
      const response = await api.get("/auth/me");
      setUser(response.data.user);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        getUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
