/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
import { createContext, useEffect, useState } from "react";

export const AddressContext = createContext({});

export const AddressProvider = ({ children }) => {
  const [city, setCity] = useState([]);
  const [paymentData, setPaymentData] = useState([]);
  const [country, setCountry] = useState([]);
  const [timeSlot, setTimeSlot] = useState([]);
  const [language, setLanguages] = useState([]);
  const [consulationCategory, setConsulationCategory] = useState([]);
  async function CitiesDisplay() {
    try {
      const response = await fetch("http://51.112.24.26:3000/setup/city/get");
      if (!response.ok) {
        throw new Error("Network response was not ok " + response.statusText);
      }
      const cityData = await response.json();
      // console.log("These are the response of cities:", cityData?.data);
      setCity(cityData?.data);
    } catch (error) {
      console.error("Failed to fetch cities:", error);
    }
  }

  // Get Countries
  async function CountryDisplay() {
    try {
      const response = await fetch(
        "http://51.112.24.26:3000/setup/country/get"
      );
      if (!response.ok) {
        throw new Error("Network response was not ok " + response.statusText);
      }
      const countryData = await response.json();
      setCountry(countryData.data);
    } catch (error) {
      console.error("Failed to fetch Countries", error);
    }
  }
  const deleteCity = async (cityId) => {
    // console.log("product Id", cityId);
    const response = await fetch(
      `http://51.112.24.26:3000/setup/city/del/${cityId}`,

      {
        method: "DELETE",
      }
    );
    if (response.ok) {
      console.log("Deleted");
      CitiesDisplay();
    }
  };
  const deleteCountry = async (countryId) => {
    console.log("product Id", countryId);
    const response = await fetch(
      `http://51.112.24.26:3000/setup/country/del/${countryId}`,

      {
        method: "DELETE",
      }
    );
    if (response.ok) {
      console.log("Deleted");
      CountryDisplay();
    }
  };

  async function paymentModeDisplay() {
    try {
      const response = await fetch(
        "http://51.112.24.26:3000/setup/definition/get/payment_methods"
      );
      if (!response.ok) {
        throw new Error("Network response was not ok " + response.statusText);
      }
      const paymentData = await response.json();
      // console.log("These are the response of cities:", paymentData?.data);
      setPaymentData(paymentData?.data);
    } catch (error) {
      console.error("Failed to fetch cities:", error);
    }
  }
  async function LanguageDisplay() {
    try {
      const response = await fetch(
        "http://51.112.24.26:3000/setup/definition/get/languages"
      );
      if (!response.ok) {
        throw new Error("Network response was not ok " + response.statusText);
      }
      const languageData = await response.json();
      // console.log(
      //   "These are the response of languageData:",
      //   languageData?.data
      // );
      setLanguages(languageData?.data);
    } catch (error) {
      console.error("Failed to fetch cities:", error);
    }
  }
  const deleteLanguages = async (paymentId) => {
    const response = await fetch(
      `http://51.112.24.26:3000/setup/definition/del/languages/${paymentId}`,

      {
        method: "DELETE",
      }
    );
    if (response.ok) {
      console.log("Deleted");
      LanguageDisplay();
    }
  };
  const deletePyamentMode = async (paymentId) => {
    const response = await fetch(
      `http://51.112.24.26:3000/setup/definition/del/payment_methods/${paymentId}`,

      {
        method: "DELETE",
      }
    );
    if (response.ok) {
      console.log("Deleted");
      paymentModeDisplay();
    }
  };
  async function timeSloteDisplay() {
    try {
      const response = await fetch(
        "http://51.112.24.26:3000/setup/definition/get/time_slots"
      );
      if (!response.ok) {
        throw new Error("Network response was not ok " + response.statusText);
      }
      const timeSloteData = await response.json();
      // console.log("These are the response of cities:", paymentData?.data);
      setTimeSlot(timeSloteData?.data);
    } catch (error) {
      console.error("Failed to fetch cities:", error);
    }
  }

  async function ConsultationCategoryDisplay() {
    try {
      const response = await fetch(
        "http://51.112.24.26:3000/setup/consultation_category/get"
      );
      if (!response.ok) {
        throw new Error("Network response was not ok " + response.statusText);
      }
      const consulationCategoryData = await response.json();

      setConsulationCategory(consulationCategoryData?.data);
    } catch (error) {
      console.error("Failed to fetch cities:", error);
    }
  }
  const deleteTimeSlot = async (timeSlotId) => {
    console.log("product Id", timeSlotId);
    const response = await fetch(
      `http://51.112.24.26:3000/setup/definition/del/time_slots/${timeSlotId}`,

      {
        method: "DELETE",
      }
    );
    if (response.ok) {
      console.log("Deleted");
      timeSloteDisplay();
    }
  };
  const deleteConsultationCategory = async (categoryId) => {
    const response = await fetch(
      `http://51.112.24.26:3000/setup/consultation_category/del/${categoryId}`,

      {
        method: "DELETE",
      }
    );
    if (response.ok) {
      console.log("Deleted");
      ConsultationCategoryDisplay();
    }
  };
  useEffect(() => {
    LanguageDisplay();
    CitiesDisplay();
    paymentModeDisplay();
    CountryDisplay();
    timeSloteDisplay();
    ConsultationCategoryDisplay();
  }, []);

  return (
    <AddressContext.Provider
      value={{
        paymentData,
        deletePyamentMode,
        city,
        country,
        CitiesDisplay,
        deleteCity,
        CountryDisplay,
        deleteCountry,
        paymentModeDisplay,
        timeSlot,
        timeSloteDisplay,
        deleteTimeSlot,
        ConsultationCategoryDisplay,
        deleteConsultationCategory,
        consulationCategory,
        language,
        LanguageDisplay,
        deleteLanguages,
      }}
    >
      {children}
    </AddressContext.Provider>
  );
};
