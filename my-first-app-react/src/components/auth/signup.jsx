"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/providers/AuthProvider";
import React, { useEffect } from "react";

export default function Signup() {
  const router = useRouter();
  const authContext = React.useContext(AuthContext);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3001/api/users/register", formData);
      router.push("/auth/login");
    } catch (error) {
      console.error("Error signing up:", error);
      const message =
        error?.response?.data?.message || "Error occurred while signing up.";
      alert(message);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light px-3 py-4">
      <div
        className="card shadow-sm border-0"
        style={{ width: "100%", maxWidth: "420px" }}
      >
        <div className="card-body p-4 p-md-5">
          <h2 className="fw-bold mb-2">Create Account</h2>
          <p className="text-muted mb-4">
            Sign up with your username, email, and password.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Username</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter your username"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="form-control"
                placeholder="Create a password"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100 mt-2">
              Sign Up
            </button>
          </form>

          <p className="text-center text-muted mt-3 mb-0">
            Already have an account?{" "}
            <a href="/auth/login" className="text-primary fw-semibold">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
