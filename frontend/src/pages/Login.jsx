import React, { useState, useEffect } from "react";
import { auth, provider } from "../firebase";
import {
  signInWithRedirect,
  getRedirectResult,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // Google Login
  const handleGoogle = () => {
    signInWithRedirect(auth, provider);
  };

  // Handle Google redirect result (ONLY after Google login)
  useEffect(() => {
    getRedirectResult(auth)
      .then((result) => {
        if (result && result.user) {
          const u = result.user;
          const userData = {
            name: u.displayName,
            email: u.email,
            photo: u.photoURL,
            uid: u.uid,
          };
          setUser(userData);
          localStorage.setItem("user", JSON.stringify(userData));
          navigate("/products");
        }
      })
      .catch(console.error);
  }, []);

  // Email + Password login
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      const u = result.user;

      const userData = {
        name: u.displayName || "",
        email: u.email,
        photo: u.photoURL || "",
        uid: u.uid,
      };

      setUser(userData);
      localStorage.setItem("user", JSON.stringify(userData));
      navigate("/products");
    } catch (err) {
      alert("Invalid email or password!");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="bg-white p-8 rounded-xl shadow-xl w-80">
        <h2 className="text-2xl font-bold text-center text-blue-900">
          Welcome Back
        </h2>

        <form onSubmit={handleEmailLogin} className="mt-4 flex flex-col gap-3">
          <input
            type="email"
            placeholder="Email"
            className="border p-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-2 rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="bg-blue-900 text-white py-2 rounded-xl hover:bg-blue-700"
          >
            Login
          </button>
        </form>

        <div className="flex items-center gap-2 my-4">
          <hr className="flex-grow" />
          <span>OR</span>
          <hr className="flex-grow" />
        </div>

        <button
          onClick={handleGoogle}
          className="w-full bg-red-500 text-white py-2 rounded-xl hover:bg-red-400"
        >
          Sign in with Google
        </button>

        <p className="text-center mt-4 text-sm">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-700 font-bold">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
