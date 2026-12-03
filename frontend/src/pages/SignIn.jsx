import React, { useState, useContext } from "react";
import backgroundImage from "../assets/images/bg.png";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../context/UserContext";

import axios from "axios";
const SignIn = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  // const [name, setName] = useState("")
  const { serverUrl, userData, setUserData } = useContext(userDataContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setErrors("");
    setLoading(true);

    try {
      let result = await axios.post(
        `${serverUrl}/api/auth/signin`,
        {
          email,
          password,
        },
        { withCredentials: true },
      );
      setUserData(result.data);
      setLoading(false);
      navigate('/')

    } catch (error) {
      setUserData(null);
      console.log("FULL ERROR:", error);
      console.log("ERROR DATA:", error.response?.data);
      console.log("STATUS CODE:", error.response?.status);
      setLoading(false);

      setErrors(
        error.response?.data?.message ||
          error.response?.data?.messagge ||
          error.message ||
          "Something went wrong!",
      );
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <form
        className="w-[90%] max-w-[450px] bg-[#03030315] p-10 backdrop-blur-md min-h-[450px] rounded-2xl border border-white/20 shadow-lg shadow-[#8EF5F4] flex flex-col items-center justify-center gap-5"
        onSubmit={handleSignIn}
      >
        <h1 className="text-white font-bold text-[25px] mb-5">
          Welcome Back! <span className="text-[#8EF5F4]">Virtual Assisstant</span>
        </h1>
        <input
          type="email"
          placeholder="Email"
          className="w-full border-2 border-white bg-transparent rounded-3xl text-white px-4 py-3 outline-none placeholder-gray-300 text-[18px]"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <div className="w-full h-[55px] text-white border-2 border-white bg-transparent rounded-3xl text-white relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="w-full h-full bg-transparent rounded-3xl text-white px-4 py-3 outline-none placeholder-gray-400 text-[18px]"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
          />
          {!showPassword && (
            <FaEye
              className="absolute top-[17px] right-[18px] text-[#559291] cursor-pointer"
              size={20}
              onClick={() => setShowPassword(true)}
            />
          )}
          {showPassword && (
            <FaEyeSlash
              className="absolute top-[17px] right-[18px] text-[#559291] cursor-pointer"
              size={20}
              onClick={() => setShowPassword(false)}
            />
          )}
        </div>
        {errors.length > 0 && <p className="text-red-500">*{errors}</p>}
        <button
          className="w-full px-4 py-3 font-semibold text-[18px] mt-5 bg-white rounded-3xl cursor-pointer hover:bg-gray-200 transition-all duration-200"
          disabled={loading}
        >
          {loading ? "Loading..." : "Sign In"}
        </button>
        <p className="text-white ">
          Create a new account{" "}
          <span
            className="text-[#8EF5F4] underline cursor-pointer hover:text-[#5eaaa8]"
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </span>
        </p>
      </form>
    </div>
  );
};

export default SignIn;
