import { useState, useEffect } from "react";
import MainSite from "./MainSite";
import ComingSoon from "./ComingSoon";

const HomeController = () => {
  const [isLive, setIsLive] = useState(null); // 👈 important

  useEffect(() => {
    const saved = localStorage.getItem("siteLive");
    setIsLive(saved ? JSON.parse(saved) : false);
  }, []);

  // 👇 prevent render until value is ready
  if (isLive === null) return null;

  return isLive ? <MainSite /> : <ComingSoon />;
};

export default HomeController;