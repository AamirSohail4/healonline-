/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
import { createContext, useEffect, useState } from "react";

export const PaymentContext = createContext({});

export const PaymntModeProvider = ({ children }) => {
  const [paymentMode, setPaymentMode] = useState([]);

  async function paymentModeDisplay() {
    try {
      const response = await fetch(
        "http://51.112.24.26:3000/setup/definition/get/payment_methods"
      );
      if (!response.ok) {
        throw new Error("Network response was not ok " + response.statusText);
      }
      const paymentData = await response.json();
      // console.log("These are the response of cities:", cityData?.data);
      setPaymentMode(paymentData?.data);
    } catch (error) {
      console.error("Failed to fetch cities:", error);
    }
  }

  // Get Countries
  // async function CountryDisplay() {
  //   try {
  //     const response = await fetch(
  //       "http://51.112.24.26:3000/setup/country/get"
  //     );
  //     if (!response.ok) {
  //       throw new Error("Network response was not ok " + response.statusText);
  //     }
  //     const countryData = await response.json();
  //     setCountry(countryData.data);
  //   } catch (error) {
  //     console.error("Failed to fetch Countries", error);
  //   }
  // }
  // const deleteCity = async (cityId) => {
  //   // console.log("product Id", cityId);
  //   const response = await fetch(
  //     `http://51.112.24.26:3000/setup/city/del/${cityId}`,

  //     {
  //       method: "DELETE",
  //     }
  //   );
  //   if (response.ok) {
  //     console.log("Deleted");
  //     paymentModeDisplay();
  //   }
  // };
  // const deleteCountry = async (countryId) => {
  //   console.log("product Id", countryId);
  //   const response = await fetch(
  //     `http://51.112.24.26:3000/setup/country/del/${countryId}`,

  //     {
  //       method: "DELETE",
  //     }
  //   );
  //   if (response.ok) {
  //     console.log("Deleted");
  //     CountryDisplay();
  //   }
  // };
  useEffect(() => {
    paymentModeDisplay();
  }, []);
  // console.log("That is called Payment Mode", paymentMode);
  return (
    <PaymentContext.Provider
      value={{
        paymentMode,
      }}
    >
      {children}
    </PaymentContext.Provider>
  );
};
