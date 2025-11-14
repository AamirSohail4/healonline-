/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
import { useState, createContext } from "react";

export const MyAccountContext = createContext({});

export const MyAccountProvider = ({ children }) => {
  const [userToken, setUserToken] = useState(localStorage.getItem("userToken"));

  return (
    <MyAccountContext.Provider
      value={{
        userToken,
        setUserToken,
      }}
    >
      {children}
    </MyAccountContext.Provider>
  );
};
