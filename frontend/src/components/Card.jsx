
import React, { useContext } from "react";
import { userDataContext } from "../context/UserContext";

const Card = ({ image }) => {
  const {
    selectedImage,
    setSelectedImage
  } = useContext(userDataContext);

  const isSelected = selectedImage === image;

  return (
    <div
     onClick={() => {
  setSelectedImage(image);
  setbackendImage(null);
  setFrontendImage(null);
}}
      className={`w-full h-[230px] sm:h-[220px] md:h-[360px] rounded-2xl overflow-hidden border-2 bg-[#111827] cursor-pointer group transition-all duration-300 hover:border-blue-400 hover:shadow-xl hover:shadow-blue-500/20 hover:-translate-y-1
        ${
          isSelected
            ? "border-blue-400 shadow-blue-500/30 shadow-xl"
            : "border-white/10"
        }`}
    >
      <img
        src={image}
        alt="AI Assistant Avatar"
        className="w-full h-full object-cover rounded-2xl transition-transform duration-500 group-hover:scale-110"
      />

      {isSelected && (
        <div className="absolute top-2 right-2 bg-blue-500 text-white rounded-full w-7 h-7 flex items-center justify-center">
          ✓
        </div>
      )}
    </div>
  );
};

export default Card;
