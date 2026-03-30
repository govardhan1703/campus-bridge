import { createContext, useState, useEffect } from "react";
import axios from "../config/axiosConfig";
import { useNavigate } from "react-router-dom";
export const AuthContext = createContext();
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [adminToken, setadminToken] = useState(
    localStorage.getItem("AdminToken") || ""
  );
  const [facultyToken, setfacultyToken] = useState(
    localStorage.getItem("FacultyToken") || ""
  );
  const navigate = useNavigate();
  useEffect(() => {
    if (adminToken) {
      localStorage.setItem("AdminToken", adminToken);
    } else {
      localStorage.removeItem("AdminToken");
    }
  }, [adminToken]);

  useEffect(() => {
    if (facultyToken) {
      localStorage.setItem("FacultyToken", facultyToken);
    } else {
      localStorage.removeItem("FacultyToken");
    }
  }, [facultyToken]);
  const fetchUser = async () => {
    try {
      const { data } = await axios.get("/api/users/get-profile");

      if (data.success) {
        setUser(data.student);
      } else {
        setUser(null);
      }
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await axios.post("/api/users/logout");
      setUser(null);
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };
  useEffect(() => {
    fetchUser();
  }, []);
  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loading,
        fetchUser,
        logout,
        adminToken,
        setadminToken,
        facultyToken,
        setfacultyToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
export default AuthProvider;