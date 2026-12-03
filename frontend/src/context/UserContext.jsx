import React, { createContext, useEffect, useState } from "react";
import axios from "axios";
export const userDataContext = createContext();

const UserContext = ({ children }) => {
  const [userData, setUserData] = useState(null);
  const [frontendImage, setFrontendImage] = useState(null);
    const [backendImage, setbackendImage] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);

  const handleCurrentUser = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/user/current-user`, {
        withCredentials: true,
      });
      setUserData(result.data);
      console.log(result.data);
    } catch (error) {
      console.log("STATUS:", error.response?.status);
      console.log("ERROR DATA:", error.response?.data);
    }
  };
  useEffect(() => {
    handleCurrentUser();
  }, []);

  const serverUrl = "http://localhost:8000";

  const value = {
    serverUrl,
    userData,
    setUserData,
    backendImage, setbackendImage,
    frontendImage, setFrontendImage,
    selectedImage, setSelectedImage
  };

  return (
    <userDataContext.Provider value={value}>
      {children}
    </userDataContext.Provider>
  );
};

export default UserContext;
