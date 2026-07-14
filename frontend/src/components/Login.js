import React, { useState } from "react";
import axios from "axios";

function Login({ setUser }) {
  const [role, setRole] = useState("student");
  const [rollNo, setRollNo] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    try {
      if (role === "teacher") {
        const res = await axios.post(
          "http://localhost:5000/auth/teacher-login",
          { username, password }
        );

        if (res.data.success) {
          setUser({ role: "teacher" });
        } else {
          alert("Invalid teacher login");
        }
      } else {
        const res = await axios.post(
          "http://localhost:5000/auth/student-login",
          { rollNo, password }
        );

        if (res.data.success) {
          setUser({ role: "student", data: res.data.student });
        } else {
          alert("Invalid student login");
        }
      }
    } catch (err) {
      alert("Login error");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>

        <select onChange={(e) => setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>

        {role === "teacher" ? (
          <input
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
          />
        ) : (
          <input
            placeholder="Roll No"
            onChange={(e) => setRollNo(e.target.value)}
          />
        )}

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <div>
          <input
            type="checkbox"
            onChange={() => setShowPassword(!showPassword)}
          />{" "}
          Show Password
        </div>

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;