import React, { useState, useContext } from "react";
import { Mail, Lock } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import { AuthContext } from "../auth/AuthProvider";
import { collegeLogin } from "../apis/collegeApi"; // ✅ NEW API
import { login as userLogin } from "../apis/userApi";

const Login = () => {
  const [state, setState] = useState("Student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const { setadminToken, setfacultyToken, fetchUser } = useContext(AuthContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (state === "Admin") {
        // ✅ Admin (College) Login
        const data = await collegeLogin({ email, password });

        if (data.success) {
          localStorage.setItem("AdminToken", data.token);
          setadminToken(data.token);
          toast.success("Admin Login Successful");
          navigate("/admin-dashboard");
        } else {
          toast.error(data.message);
        }
        } else if (state === "Student") {
          // Student login
          const data = await userLogin({ email, password });
          if (data.success) {
            localStorage.setItem("StudentToken", data.token);
            toast.success("Student Login Successful");
            // refresh auth context user
            try {
              await fetchUser();
            } catch (e) {
              console.error("fetchUser after login failed", e);
            }
            navigate("/Dashboard");
          } else {
            toast.error(data.message || "Student login failed");
          }
      } else {
        // ✅ Faculty Login (keep your existing API if working)
        const { data } = await axios.post("/api/faculty/login", {
          email,
          password,
        });

        if (data.success) {
          localStorage.setItem("FacultyToken", data.token);
          setfacultyToken(data.token);
          toast.success("Faculty Login Successful");
          navigate("/faculty-dashboard");
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(
        error?.message || "Something went wrong. Please try again."
      );
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-green-100">
      <motion.div
        className="w-full max-w-md p-8 text-white bg-gray-900 shadow-2xl rounded-2xl"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-bold text-center">
          <span className="text-white">{state}</span> Login
        </h2>

        <form onSubmit={onSubmitHandler} className="mt-6 space-y-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Input
              icon={Mail}
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Input
              icon={Lock}
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </motion.div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="w-full py-3 font-bold bg-purple-500 rounded-xl hover:bg-purple-600 focus:outline-none"
            type="submit"
          >
            Login
          </motion.button>
        </form>

        {/* 🔁 Switch Login */}
        <div className="mt-4 text-center">
          {state === "Admin" ? (
            <p>
              Faculty Login?{" "}
              <span
                className="text-blue-400 cursor-pointer hover:underline"
                onClick={() => setState("Faculty")}
              >
                Click here
              </span>
            </p>
          ) : (
            <p>
              Admin Login?{" "}
              <span
                className="text-blue-400 cursor-pointer hover:underline"
                onClick={() => setState("Admin")}
              >
                Click here
              </span>
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Login;