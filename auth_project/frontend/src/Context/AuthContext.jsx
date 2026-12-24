import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import api from "../services/api";

const AuthContext = createContext();
// provide authentication data that need to the whole application
export const AuthProvider = ({ children }) => {

  //stores user data
  const [user, setUser] = useState(null);
  //loading state
  const [loading, setLoading] = useState(true);

  // fetch current user data from backend
  const getUser = async () => {
    try {
      const response = await api.get("/auth/me");
      //backend se user data ko set karta hai.
      setUser(response.data.user);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  //component mount hone per getuser function execute kro
  useEffect(() => {
    getUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, getUser }}
    >
      { /* //wrapped user data */ }
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);