import axios from "axios";
import { useEffect, useState } from "react";

export const AppointmentCalendar = () => {
  const [docterAppointment, setDocterAppointment] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());

  const fetchDocterAppointmentDetails = async () => {
    try {
      const response = await axios.get(
        `http://51.112.24.26:3000/admin/doctors/appointment/get/3/ALL`
      );
      if (response.status === 200) {
        const { data } = response.data;
        setDocterAppointment(data);
      } else {
        throw new Error(
          `Failed to fetch appointment details: ${response.statusText}`
        );
      }
    } catch (error) {
      console.error("Failed to fetch appointment details:", error);
    }
  };

  useEffect(() => {
    fetchDocterAppointmentDetails();
  }, []);

  const getStartDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  // Helper function to get the total days in a month
  const getTotalDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  // Function to organize appointments by date
  const organizeAppointmentsByDate = (date) => {
    const appointmentsByDate = {};

    docterAppointment.forEach((item) => {
      const appointmentDate = new Date(item.appointment_date);
      const appointmentDay = appointmentDate.getDate();
      const appointmentMonth = appointmentDate.getMonth();
      const appointmentYear = appointmentDate.getFullYear();

      if (
        appointmentMonth === date.getMonth() &&
        appointmentYear === date.getFullYear()
      ) {
        if (!appointmentsByDate[appointmentDay]) {
          appointmentsByDate[appointmentDay] = [];
        }
        appointmentsByDate[appointmentDay].push(item);
      }
    });

    return appointmentsByDate;
  };

  // Function to render the appointment calendar
  const renderAppointmentCalendar = () => {
    const appointmentsByDate = organizeAppointmentsByDate(currentDate);
    const startDay = getStartDayOfMonth(currentDate);
    const totalDays = getTotalDaysInMonth(currentDate);

    const calendarRows = [];
    let currentDay = 1;
    let isStartDayReached = false;

    // Loop through weeks
    for (let week = 0; week < 6; week++) {
      const days = [];

      // Loop through days of the week
      for (let day = 0; day < 7; day++) {
        if (!isStartDayReached && day === startDay) {
          isStartDayReached = true;
        }

        if (isStartDayReached && currentDay <= totalDays) {
          days.push(
            <td key={day}>
              {currentDay}
              {appointmentsByDate[currentDay] && (
                <div>
                  {appointmentsByDate[currentDay].map((appointment, index) => (
                    <div key={index}>
                      <a className="appointment">
                        {appointment.time_slot} - {appointment.appointment_type}
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </td>
          );
          currentDay++;
        } else {
          days.push(<td key={day}></td>);
        }
      }

      calendarRows.push(<tr key={week}>{days}</tr>);
    }

    return calendarRows;
  };

  // Function to go to the previous month
  const prevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  };

  // Function to go to the next month
  const nextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  };

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const currentMonth = monthNames[currentDate.getMonth()];
  const currentYear = currentDate.getFullYear();

  return (
    <>
      <main className="main-wrap">
        <section className="content-main">
          <div className="content-header">
            <div className="col-12">
              <div className="card">
                <div className="calendar-header">
                  <h3 className="heading_calendar">
                    Appointment Calendar - {currentMonth} {currentYear}
                  </h3>
                  <div className="butn_boxes">
                    <button onClick={prevMonth} className="edit_btn">
                      Previous Month
                    </button>
                    <button onClick={nextMonth} className="edit_btn">
                      Next Month
                    </button>
                  </div>
                </div>
                <div style={{ overflowX: "auto" }}>
                  <table className="calendar">
                    <thead>
                      <tr>
                        <th>Sunday</th>
                        <th>Monday</th>
                        <th>Tuesday</th>
                        <th>Wednesday</th>
                        <th>Thursday</th>
                        <th>Friday</th>
                        <th>Saturday</th>
                      </tr>
                    </thead>
                    <tbody>{renderAppointmentCalendar()}</tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};
