/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
import { createContext, useEffect, useState } from "react";

export const DocterInfoContext = createContext({});

export const DocterInfoProvider = ({ children }) => {
  const [docterData, setDocterData] = useState([]);
  const [patientData, setPatientData] = useState([]);
  const [dashboardCount, setDashboardCount] = useState([]);
  const [monthlyAppointmens, setMonthlyAppointments] = useState([]);
  const [allAppointments, setAllAppointments] = useState([]);

  async function MonthlyAppointmentsDisplay() {
    try {
      const response = await fetch(
        "http://51.112.24.26:3000/admin/dashboard/get_monthly_appointments_count"
      );
      if (!response.ok) {
        throw new Error("Network response was not ok " + response.statusText);
      }
      const responseData = await response.json();
      setMonthlyAppointments(responseData?.data);
    } catch (error) {
      console.log("Failde to Fetch Dashboard Details:", error);
    }
  }
  async function DashboardCountDisplay() {
    try {
      const response = await fetch(
        "http://51.112.24.26:3000/admin/dashboard/get_counts"
      );
      if (!response.ok) {
        throw new Error("Network response was not ok " + response.statusText);
      }
      const responseData = await response.json();
      setDashboardCount(responseData?.data[0]);
    } catch (error) {
      console.log("Failde to Fetch Dashboard Details:", error);
    }
  }

  async function DrInfoDisplay() {
    try {
      const response = await fetch(
        "http://51.112.24.26:3000/admin/doctors/get"
      );
      if (!response.ok) {
        throw new Error("Network response was not ok " + response.statusText);
      }
      const cityData = await response.json();
      // console.log("These are the response of doctors:", cityData?.data);
      setDocterData(cityData?.data);
    } catch (error) {
      console.error("Failed to fetch doctors:", error);
    }
  }

  const deleteDocter = async (docterId) => {
    // console.log("doctor Id", docterId);
    try {
      const response = await fetch(
        `http://51.112.24.26:3000/admin/doctors/del/${docterId}`,
        {
          method: "DELETE",
        }
      );
      if (response.ok) {
        console.log("Deleted");
        DrInfoDisplay();
      } else {
        console.error("Failed to delete doctor:", response.statusText);
      }
    } catch (error) {
      console.error("Error while deleting doctor:", error);
    }
  };
  async function PatinentInfoDisplay() {
    try {
      const response = await fetch(
        "http://51.112.24.26:3000/admin/patients/get"
      );
      if (!response.ok) {
        throw new Error("Network response was not ok " + response.statusText);
      }
      const patientData = await response.json();
      // console.log("These are the response of doctors:", cityData?.data);
      setPatientData(patientData?.data);
    } catch (error) {
      console.error("Failed to fetch doctors:", error);
    }
  }

  const deletePatient = async (patientId) => {
    console.log("doctor Id", patientId);
    try {
      const response = await fetch(
        `http://51.112.24.26:3000/admin/patients/del/${patientId}`,
        {
          method: "DELETE",
        }
      );
      if (response.ok) {
        console.log("Deleted");
        PatinentInfoDisplay();
      } else {
        console.error("Failed to delete doctor:", response.statusText);
      }
    } catch (error) {
      console.error("Error while deleting doctor:", error);
    }
  };

  async function AllAppointmentsDisplay() {
    try {
      const response = await fetch(
        "http://51.112.24.26:3000/admin/appointment/get/0/0/ALL"
      );
      if (!response.ok) {
        throw new Error("Network response was not ok " + response.statusText);
      }
      const appointmentData = await response.json();
      console.log("Data Reponse", appointmentData);

      setAllAppointments(appointmentData?.data);
    } catch (error) {
      console.error("Failed to fetch doctors:", error);
    }
  }
  useEffect(() => {
    DrInfoDisplay();
    PatinentInfoDisplay();
    DashboardCountDisplay();
    MonthlyAppointmentsDisplay();
    AllAppointmentsDisplay();
  }, []);

  return (
    <DocterInfoContext.Provider
      value={{
        docterData,
        patientData,
        deleteDocter,
        DrInfoDisplay,
        deletePatient,
        PatinentInfoDisplay,
        dashboardCount,
        monthlyAppointmens,
        allAppointments,
        AllAppointmentsDisplay,
      }}
    >
      {children}
    </DocterInfoContext.Provider>
  );
};
