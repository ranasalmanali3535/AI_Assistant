
import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../context/UserContext";
import {
  LuBot,
  LuSparkles,
  LuArrowRight,
  LuCheck,
  LuOrbit,
  LuZap,
} from "react-icons/lu";

const Customize2 = () => {
  const { userData } = useContext(userDataContext);

  const [name, setName] = useState(userData?.name || "");
  const [showReady, setShowReady] = useState(false);

  const navigate = useNavigate();

  const suggestions = ["NOVA", "JARVIS", "ATLAS", "ALEX"];

  const handleCreate = () => {
    if (!name.trim()) return;
    setShowReady(true);

    // Backend integration and navigation will be added here.
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050816] text-white flex flex-col items-center justify-center px-5 py-10">

      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 w-[450px] h-[450px] rounded-full bg-blue-600/20 blur-[150px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[450px] h-[450px] rounded-full bg-purple-600/20 blur-[150px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-500/[0.06] blur-[130px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-5xl">

        {/* Progress Section */}
        <div className="max-w-xl mx-auto mb-14">

          <div className="flex justify-between items-center mb-4">
            <span className="text-xs sm:text-sm text-cyan-300 font-semibold tracking-widest uppercase">
              Personalization
            </span>

            <span className="text-xs sm:text-sm text-gray-400">
              02 / 02
            </span>
          </div>

          {/* Progress Line */}
          <div className="w-full h-[5px] rounded-full bg-white/10 overflow-hidden">
            <div className="w-full h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_15px_rgba(34,211,238,0.6)]" />
          </div>

          <div className="flex justify-between mt-3">
            <span className="flex items-center gap-2 text-xs text-gray-400">
              <LuCheck className="text-cyan-400" />
              Choose Avatar
            </span>

            <span className="flex items-center gap-2 text-xs text-cyan-300">
              <LuSparkles />
              Name Assistant
            </span>
          </div>
        </div>

        {/* AI Orb */}
        <div className="relative flex justify-center mb-9">

          <div className="absolute w-52 h-52 sm:w-64 sm:h-64 rounded-full border border-cyan-400/20 animate-pulse" />

          <div className="absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full border border-purple-400/20" />

          <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-cyan-300 via-blue-600 to-purple-700 flex items-center justify-center shadow-[0_0_80px_rgba(59,130,246,0.35)]">
            <div className="absolute inset-3 rounded-full border border-white/20" />
            <LuBot className="w-16 h-16 sm:w-20 sm:h-20 text-white" />
          </div>

          <LuSparkles className="absolute top-2 right-[25%] text-cyan-300" size={22} />
          <LuOrbit className="absolute bottom-3 left-[25%] text-purple-300" size={25} />

        </div>

        {/* Heading */}
        <div className="text-center mb-10">

          <div className="flex justify-center items-center gap-2 text-cyan-300 text-xs tracking-[4px] uppercase mb-4">
            <LuSparkles />
            Final Step
            <LuSparkles />
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            What Should I
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500">
              Call Myself?
            </span>
          </h1>

          <p className="text-gray-400 text-sm sm:text-base max-w-lg mx-auto mt-5 leading-7">
            Give your AI a name that reflects its personality.
            Make your assistant truly yours.
          </p>
        </div>

        {/* Name Input - No Form Card */}
        <div className="max-w-2xl mx-auto">

          <div className="relative group">

            <LuBot className="absolute left-5 top-1/2 -translate-y-1/2 text-cyan-400" size={24} />

            <input
              type="text"
              placeholder="Enter your AI's name..."
              value={name}
              maxLength={20}
              onChange={(e) => {
                setName(e.target.value);
                setShowReady(false);
              }}
              className="w-full bg-white/[0.04] border border-white/10 rounded-2xl py-5 pl-14 pr-16 text-white text-lg sm:text-xl outline-none backdrop-blur-xl focus:border-cyan-400/70 focus:bg-cyan-400/[0.04] focus:shadow-[0_0_30px_rgba(34,211,238,0.10)] transition-all placeholder:text-gray-600"
            />

            <span className="absolute right-5 top-1/2 -translate-y-1/2 text-xs text-gray-500">
              {name.length}/20
            </span>

          </div>

          {/* Suggestions */}
          <div className="mt-6 text-center">

            <p className="text-xs text-gray-500 mb-4 tracking-wide">
              OR CHOOSE A NAME
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              {suggestions.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => {
                    setName(item);
                    setShowReady(false);
                  }}
                  className={`px-5 py-2.5 rounded-xl border text-xs font-bold tracking-wider transition-all duration-300 ${
                    name === item
                      ? "border-cyan-400 bg-cyan-400/15 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.12)]"
                      : "border-white/10 bg-white/[0.03] text-gray-400 hover:border-cyan-400/50 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Live Preview */}
          <div className="flex justify-center items-center gap-3 mt-9 text-gray-400">

            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-700 flex items-center justify-center">
              <LuBot size={23} className="text-white" />
            </div>

            <div>
              <p className="text-[10px] tracking-widest text-gray-500 uppercase">
                Your Assistant
              </p>
              <p className="text-sm font-semibold text-white">
                {name.trim() || "Your AI Assistant"}
              </p>
            </div>

            <span className="w-2 h-2 rounded-full bg-green-400 shadow-[0_0_10px_#4ade80]" />

          </div>

          {/* Continue Button */}
          <div className="flex justify-center mt-9">

            <button
              type="button"
              onClick={handleCreate}
              disabled={!name.trim()}
              className="group flex items-center justify-center gap-3 px-9 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-bold shadow-lg shadow-blue-600/20 hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            >
              {showReady ? "Identity Ready!" : "Create My Assistant"}

              {showReady ? (
                <LuCheck size={20} />
              ) : (
                <LuArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              )}
            </button>

          </div>

          {showReady && (
            <p className="text-center text-cyan-300 text-xs mt-4">
              <LuCheck className="inline mr-1" />
              Your AI identity is ready!
            </p>
          )}

        </div>

        {/* Footer */}
        <div className="flex justify-center items-center gap-2 mt-12 text-gray-600 text-xs">
          <LuZap className="text-cyan-500" />
          Create. Personalize. Experience AI.
        </div>

      </div>
    </div>
  );
};

export default Customize2;
