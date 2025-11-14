import { useState } from "react";
import "../assets/css/activebtn.css";

const ActiveButton = () => {
  const [isActive, setIsActive] = useState(false);

  const handleClick = () => {
    setIsActive(!isActive);
  };

  return (
    <button
      className={`button ${isActive ? "active" : ""}`}
      onClick={handleClick}
      id="activeicon"
    >
      {isActive ? "Active" : "Inactive"}
    </button>
  );
};

export default ActiveButton;
