"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import axios from "axios";
import React, { useEffect } from "react";
import { useAuth } from "../../contexts/AuthContext";

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const { setUser } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setIsLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:3001/api/auth/login",
        formData,
      );

      const { accessToken } = response.data;

      if (accessToken) {
        localStorage.setItem("accessToken", accessToken);
      }

      setUser(response.data.user);

      router.push("/cms/books");
    } catch (err) {
      console.error("Error logging in:", err);
      const message =
        err?.response?.data?.message || "Error occurred while logging in.";
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light px-3 py-4">
      <div
        className="card shadow-sm border-0"
        style={{ width: "100%", maxWidth: "420px" }}
      >
        <div className="card-body p-4 p-md-5">
          <h2 className="fw-bold mb-2">Welcome Back</h2>
          <p className="text-muted mb-4">Login with your email and password.</p>

          {errorMessage ? (
            <div className="alert alert-danger py-2" role="alert">
              {errorMessage}
            </div>
          ) : null}

          <form onSubmit={handleSubmit}>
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
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 mt-2"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="text-center text-muted mt-3 mb-0">
            Don&apos;t have an account?{" "}
            <a href="/auth/signup" className="text-primary fw-semibold">
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
