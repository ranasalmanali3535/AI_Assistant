
import React, { useContext, useState, useRef } from "react";
import Card from "../components/Card";

import image2 from "../assets/images/img2.png";
import image3 from "../assets/images/img3.png";
import image4 from "../assets/images/img4.png";
import image5 from "../assets/images/img5.png";
import image6 from "../assets/images/img6.png";
import image7 from "../assets/images/img7.png";
import image8 from "../assets/images/img8.png";

import {
  LuImagePlus,
  LuSparkles,
  LuArrowRight,
  LuBot,
  LuCheck,
  LuUpload
} from "react-icons/lu";

import { userDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

const Customize = () => {

  const {
    backendImage,
    setbackendImage,
    frontendImage,
    setFrontendImage,
    selectedImage,
    setSelectedImage
  } = useContext(userDataContext);

  const [loading, setLoading] = useState(false);
  const inputImage = useRef();
  const navigate = useNavigate();

  const images = [
    image2, image3, image4,
    image5, image6, image7, image8
  ];

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file");
      return;
    }

    setbackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
    setSelectedImage("uploaded");
  };

  const handleNext = () => {
    if (!selectedImage) return;
    navigate("/customize2");
  };

  return (
    <div className="relative min-h-screen w-full bg-[#050816] text-white px-4 py-10 sm:px-8 overflow-hidden">

      {/* Background Effects */}
      <div className="fixed top-[-150px] left-[-100px] w-96 h-96 bg-blue-600/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-150px] right-[-100px] w-96 h-96 bg-purple-600/20 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">

        {/* Progress */}
        <div className="max-w-md mx-auto mb-12">

          <div className="flex justify-between text-xs text-gray-400 mb-3">
            <span className="text-cyan-300 font-semibold">
              STEP 01 / 02
            </span>
            <span>Avatar Selection</span>
          </div>

          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div className="w-1/2 h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-600" />
          </div>

        </div>

        {/* Heading */}
        <div className="text-center mb-12">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 text-cyan-300 text-xs tracking-widest uppercase mb-6">
            <LuSparkles />
            AI Personalization Studio
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            Choose Your
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500">
              AI Identity
            </span>
          </h1>

          <p className="text-gray-400 mt-5 max-w-xl mx-auto text-sm sm:text-base leading-7">
            Every intelligent assistant needs a unique identity.
            Select an avatar or upload your own image.
          </p>

        </div>

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">

          <div>
            <p className="text-cyan-400 text-xs uppercase tracking-widest mb-2">
              Explore Collection
            </p>

            <h2 className="text-2xl font-bold">
              Choose Your Avatar
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              Select one image for your personal AI assistant.
            </p>
          </div>

          <span className="w-fit px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-gray-300 text-xs">
            {images.length} Available Avatars
          </span>

        </div>

        {/* Avatar Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-5">

          {images.map((image, index) => (
            <div
              key={index}
              className="relative rounded-2xl overflow-hidden bg-[#0c1225] border border-white/10 p-1 transition-all duration-300 hover:border-cyan-400/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              <Card image={image} />
            </div>
          ))}

          {/* Upload Card */}
          <label
            htmlFor="avatar-upload"
            className={`relative w-full h-[230px] sm:h-[220px] md:h-[360px] flex flex-col items-center justify-center rounded-2xl border-2 border-dashed overflow-hidden cursor-pointer transition-all duration-300 group
            ${
              selectedImage === "uploaded"
                ? "border-cyan-400 shadow-xl shadow-cyan-500/20"
                : "border-white/15 bg-white/[0.02] hover:border-cyan-400/60 hover:bg-cyan-400/5"
            }`}
          >

            {!frontendImage ? (
              <div className="flex flex-col items-center gap-4">

                <div className="w-14 h-14 rounded-2xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <LuUpload className="w-7 h-7 text-cyan-300" />
                </div>

                <div className="text-center">
                  <p className="font-semibold text-white">
                    Upload Your Own
                  </p>

                  <p className="text-xs text-gray-500 mt-2">
                    Choose from your device
                  </p>
                </div>

              </div>
            ) : (
              <img
                src={frontendImage}
                alt="Uploaded Avatar"
                className="w-full h-full object-cover"
              />
            )}

            {selectedImage === "uploaded" && (
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center shadow-lg">
                <LuCheck className="text-white" />
              </div>
            )}

            <input
              type="file"
              id="avatar-upload"
              accept="image/*"
              className="hidden"
              ref={inputImage}
              onChange={handleImage}
            />

          </label>

        </div>

        {/* Selected Preview */}
        {selectedImage && (
          <div className="mt-10 p-5 sm:p-6 rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 flex flex-col sm:flex-row items-center gap-4">

            <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#111a32] flex items-center justify-center border border-white/10">
              {selectedImage === "uploaded" && frontendImage ? (
                <img
                  src={frontendImage}
                  alt="Selected"
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={selectedImage}
                  alt="Selected"
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <div className="flex-1 text-center sm:text-left">
              <p className="text-xs text-cyan-400 uppercase tracking-wider">
                Your Selection
              </p>

              <h3 className="font-semibold mt-1">
                {selectedImage === "uploaded"
                  ? "Custom Uploaded Avatar"
                  : "AI Avatar Selected"}
              </h3>
            </div>

            <div className="flex items-center gap-2 text-green-400 text-sm">
              <LuCheck />
              Selected
            </div>

          </div>
        )}

        {/* Bottom Action */}
        <div className="flex justify-center mt-10">

          {selectedImage && (
            <button
              onClick={handleNext}
              disabled={loading}
              className="w-full sm:w-auto min-w-[230px] px-10 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-bold flex items-center justify-center gap-3 shadow-lg shadow-blue-600/20 hover:shadow-blue-500/40 hover:scale-105 transition-all duration-300 disabled:opacity-50"
            >
              Continue to Next Step
              <LuArrowRight size={20} />
            </button>
          )}

        </div>

        {/* Footer */}
        <div className="text-center mt-14">
          <p className="text-gray-600 text-xs">
            <LuBot className="inline mr-2 text-cyan-400" />
            Build an AI assistant that feels like yours.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Customize;
