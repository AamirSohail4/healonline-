import { useState, useEffect, useContext } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { DocterInfoContext } from "../context/DocterInfoContext";

export const MonthlyAppointmentsGraph = () => {
  const { monthlyAppointmens } = useContext(DocterInfoContext);
  const [currentMonthData, setCurrentMonthData] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1); // Initialize with current month (1-indexed)
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  useEffect(() => {
    // Filter appointments for the selected month and year
    const filteredAppointments = monthlyAppointmens.filter((appointment) => {
      const appointmentDate = new Date(appointment.appointment_date);
      return (
        appointmentDate.getMonth() + 1 === selectedMonth &&
        appointmentDate.getFullYear() === selectedYear
      );
    });

    // Aggregate appointments by date within the selected month
    const appointmentsByDate = {};
    filteredAppointments.forEach((appointment) => {
      const date = new Date(appointment.appointment_date)
        .toISOString()
        .slice(0, 10); // Get yyyy-mm-dd format
      if (appointmentsByDate[date]) {
        appointmentsByDate[date] += parseInt(appointment.appointments_count);
      } else {
        appointmentsByDate[date] = parseInt(appointment.appointments_count);
      }
    });

    // Transform grouped data into an array of objects with date and appointments count
    const monthlyData = Object.keys(appointmentsByDate).map((date) => ({
      date,
      appointments: appointmentsByDate[date],
    }));

    setCurrentMonthData(monthlyData);
  }, [monthlyAppointmens, selectedMonth, selectedYear]);

  const handleMonthChange = (event) => {
    setSelectedMonth(parseInt(event.target.value));
  };

  const handleYearChange = (event) => {
    setSelectedYear(parseInt(event.target.value));
  };

  return (
    <div className="row">
      <div className="col-lg-12">
        <div className="chart-container">
          <h4>
            Monthly Appointments - {getMonthName(selectedMonth)}, {selectedYear}
          </h4>
          <div className="row">
            <div className="col-lg-2">
              <div className="month-selection">
                <select
                  value={selectedMonth}
                  onChange={handleMonthChange}
                  className="form-control"
                >
                  {Array.from({ length: 12 }, (_, index) => index + 1).map(
                    (month) => (
                      <option key={month} value={month}>
                        {getMonthName(month)}
                      </option>
                    )
                  )}
                </select>
                <select
                  value={selectedYear}
                  onChange={handleYearChange}
                  className="form-control"
                >
                  {Array.from(
                    { length: 5 },
                    (_, index) => new Date().getFullYear() - index
                  ).map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="chart-responsive-container">
            <ResponsiveContainer width="100%" height={400}>
              <LineChart
                data={currentMonthData}
                margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="appointments"
                  stroke="#8884d8"
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

const getMonthName = (month) => {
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
  return monthNames[month - 1];
};
