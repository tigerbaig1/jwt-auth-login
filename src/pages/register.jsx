import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerAPI } from "../api/auth";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    
    try {
      const userData = { name, email, password };
      await registerAPI(userData);
      setSuccess("Registration Successful! Redirecting to login...");
      
      // 2 second ke delay ke baad automatic login screen par bhej dega
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-400 flex items-center justify-center p-4">
      <div className="bg-gray-200 p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Create Account
        </h2>

        {error && (
          <p className="bg-red-100 border border-red-400 text-red-700 text-sm text-center p-2 rounded mb-4">
            {error}
          </p>
        )}

        {success && (
          <p className="bg-green-100 border border-green-400 text-green-700 text-sm text-center p-2 rounded mb-4">
            {success}
          </p>
        )}

        <form onSubmit={handleRegister} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            required
            className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300 outline-none"
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email Address"
            required
            className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300 outline-none"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            required
            className="w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300 outline-none"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="w-full bg-purple-600 text-white py-2 rounded font-semibold hover:bg-purple-700 transition-colors">
            Register Student
          </button>
        </form>

        <p className="text-sm text-center mt-4 text-gray-600">
          Already have an account?{" "}
          <Link to="/" className="text-blue-600 font-medium hover:underline">
            Login Here
          </Link>
        </p>
      </div>
    </div>
  );
}