// src/Login.jsx
import React, { useState } from "react";

const BACKEND_URL = "http://127.0.0.1:8000"; // your FastAPI backend

export default function Login() {
  const [userType, setUserType] = useState("student"); // student or faculty
  const [rollNumber, setRollNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      let url = "";
      let body = {};

      if (userType === "student") {
        url = `${BACKEND_URL}/api/auth/login-student`;
        body = { roll_number: rollNumber };
      } else {
        url = `${BACKEND_URL}/api/auth/login-faculty`;
        body = { email, password };
      }

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.detail || "Login failed");
        return;
      }

      console.log("Login Success:", data);
      setMessage(`Welcome, ${data.name}! User Type: ${data.user_type}`);
    } catch (err) {
      console.error("Error:", err);
      setMessage("Login failed. Server error.");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "50px auto", textAlign: "center" }}>
      <h2>Login</h2>

      <div style={{ marginBottom: 20 }}>
        <button
          onClick={() => setUserType("student")}
          style={{
            marginRight: 10,
            backgroundColor: userType === "student" ? "#4caf50" : "#ccc",
            color: userType === "student" ? "#fff" : "#000",
            padding: "8px 16px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Student
        </button>
        <button
          onClick={() => setUserType("faculty")}
          style={{
            backgroundColor: userType === "faculty" ? "#4caf50" : "#ccc",
            color: userType === "faculty" ? "#fff" : "#000",
            padding: "8px 16px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Faculty
        </button>
      </div>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {userType === "student" && (
          <input
            type="text"
            placeholder="Roll Number"
            value={rollNumber}
            onChange={(e) => setRollNumber(e.target.value)}
            required
          />
        )}

        {userType === "faculty" && (
          <>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </>
        )}

        <button type="submit" style={{ padding: "10px", backgroundColor: "#4caf50", color: "#fff", border: "none" }}>
          Login
        </button>
      </form>

      {message && <p style={{ marginTop: 20 }}>{message}</p>}
    </div>
  );
}
