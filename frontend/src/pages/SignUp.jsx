import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { LuBookOpen } from "react-icons/lu";
import Input from "../components/Input";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import { validateEmail } from "../utils/helper";
import { AuthContext } from "../context/AuthContext";

const SignUp = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { updateUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();

    if (!fullName) {
      toast.error("Please enter your full name");
      return;
    }
    if (!validateEmail(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    if (!password || password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    setLoading(true);
    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        fullName,
        email,
        password,
      });
      updateUser(response.data);
      toast.success("Account created successfully");
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-ink px-4 relative overflow-hidden">
      <div className="absolute inset-0 paper-grain opacity-40" />
      <div className="w-full max-w-sm bg-paper p-8 rounded-2xl shadow-2xl relative rise-in">
        <div className="flex items-center gap-2 mb-6">
          <LuBookOpen className="text-gold" size={22} />
          <span className="font-display text-lg font-semibold text-ink tracking-wide">
            The Ledger
          </span>
        </div>
        <h3 className="font-display text-2xl font-semibold text-ink mb-1">Open an Account</h3>
        <p className="text-sm text-ink/50 mb-6">
          Join us today by entering your details below
        </p>

        <form onSubmit={handleSignUp}>
          <Input
            label="Full Name"
            placeholder="John Doe"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <Input
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Password"
            type="password"
            placeholder="Min 8 Characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-ink text-paper py-2.5 rounded-lg text-sm font-medium mt-2 hover:bg-ink/90 transition-colors disabled:opacity-60 border-b-2 border-gold"
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>

          <p className="text-sm text-ink/50 mt-4 text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-gold font-medium">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
