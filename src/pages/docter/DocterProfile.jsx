import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import productImg from "../../assets/imgs/brands/docter.png";
import { MyAccountContext } from "../../context/AccountContext";
import { Icon } from "@iconify/react";

export const DocterProfile = () => {
  const { userToken } = useContext(MyAccountContext);
  const [activeTab, setActiveTab] = useState("AppointmentList");
  const [activeTab1, setActiveTab1] = useState("DoctorsServicesList");
  const [drData, setDrData] = useState([]);
  const [DrServices, setDrServices] = useState([]);
  const [docterAppointment, SetDrocterAppointment] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedId, setSelectedId] = useState(null);
  const [currentDate, setCurrentDate] = useState(new Date());

  const handleStatusChange = (event, id) => {
    setSelectedStatus(event.target.value);
    setSelectedId(id);
  };
  const { id } = useParams();
  const navigate = useNavigate();

  const DocterAppointmentDetails = async () => {
    try {
      const response = await axios.get(
        `http://51.112.24.26:3000/admin/doctors/appointment/get/${id}/ALL`
      );
      if (response.status === 200) {
        const appointmentData = response.data;
        SetDrocterAppointment(appointmentData.data);
      } else {
        throw new Error(
          `Failed to fetch appointment details: ${response.statusText}`
        );
      }
    } catch (error) {
      console.error("Failed to fetch appointment details:", error);
    }
  };
  const handleUpdateStatuse = async (event) => {
    event.preventDefault();

    const formData = new FormData();
    formData.append("status", selectedStatus);
    formData.append("reason", "Test Notes");
    try {
      const response = await axios.patch(
        `http://51.112.24.26:3000/admin/doctors/appointment/update_status/${id}/${selectedId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log("Response from API:", response.data);
      alert("Record Updated successfully!");
      DocterAppointmentDetails();
    } catch (error) {
      if (error.response && error.response.status === 500) {
        alert("Duplicate entry");
      } else {
        console.error("Error while posting data:", error);
      }
    }
  };
  console.log("That is a Docter Information drData Available", drData);
  // console.log(
  //   "That is a Docter Information DrServices Available",
  //   DrServices
  // );
  useEffect(() => {
    async function fetchDrDetails() {
      try {
        const response = await axios.get(
          `http://51.112.24.26:3000/admin/doctors/get/${id}`
        );
        if (response.status === 200) {
          const docterData = response?.data;
          setDrData(docterData?.data);
          setDrServices(docterData?.data?.consultation_list);
          throw new Error(
            `Failed to fetch city details: ${response.statusText}`
          );
        }
      } catch (error) {
        console.error("Failed to fetch city details:", error);
      }
    }
    fetchDrDetails();
    DocterAppointmentDetails();
  }, [id]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };
  const handleTabChanges = (tab) => {
    setActiveTab1(tab);
  };
  if (!userToken) {
    return <Navigate to="/admin/login" replace />;
  }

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
    <main className="main-wrap">
      <section className="content-main">
        <div className="content-header">
          <div>
            <h4 className="mb-0 font-size-18">Doctor Profile</h4>
          </div>
          <div>
            <a className="content-title card-title">Doctor Information</a>
          </div>
        </div>
        <div className="row">
          <div className="col-12 col-lg-4">
            <div className="row">
              <div className="col-12">
                <div className="card overflow-hidden">
                  <div className="bg-primary-subtle">
                    <div className="row">
                      <div className="col-7">
                        <div className="text-primary p-3">
                          <h5 className="text-primary">Doctor Information</h5>
                        </div>
                      </div>
                      <div className="col-5 align-self-end">
                        <img
                          src="https://doctorly-h.themesbrand.website/build/images/profile-img.png"
                          alt=""
                          className="img-fluid"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="card-body pt-0">
                    <div className="row">
                      <div className="col-sm-4">
                        <div className="avatar-md profile-user-wid mb-4">
                          {drData?.image_path ? (
                            <>
                              <img
                                className="profileImage"
                                src={`http://51.112.24.26:3000/${drData?.image_path}`}
                                alt=""
                              />
                            </>
                          ) : (
                            <img
                              className="profileImage"
                              src={productImg}
                              alt=""
                            />
                          )}
                        </div>
                        <h5 className="font-size-15 text-truncate extraclass">
                          {drData?.first_name}
                          {drData?.last_name}
                        </h5>
                        {/* <p className="text-muted mb-0 text-truncate extraclass ">
                          <span className="profiession">Madicen</span>
                        </p> */}
                      </div>
                      <div className="col-sm-8">
                        <div className="pt-4">
                          <div className="row mt-4">
                            <div className="btn_eidit">
                              <button
                                onClick={() => navigate(`/updateDocter/${id}`)}
                                className="edit_btn"
                                style={{
                                  cursor: "pointer",
                                  textDecoration: "none",
                                  color: "white",
                                }}
                              >
                                Edit Profile
                                <i
                                  className="fa fa-long-arrow-right"
                                  style={{ color: "white" }}
                                ></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card">
                  <div className="card-body">
                    <h4 className="card-title mb-4">Personal Information</h4>
                    <div className="table-responsive">
                      <table className="table mb-0">
                        <tbody>
                          <tr>
                            <th scope="row">Full Name:</th>
                            <td>
                              {drData?.first_name}
                              {drData?.last_name}
                            </td>
                          </tr>
                          <tr>
                            <th scope="row">Contact No:</th>
                            <td> {drData?.phone_number} </td>
                          </tr>
                          <tr>
                            <th scope="row">Language:</th>
                            <td> {drData?.language} </td>
                          </tr>
                          <tr>
                            <th scope="row">Degree:</th>
                            <td> {drData?.degree} </td>
                          </tr>
                          <tr>
                            <th scope="row">Experience:</th>
                            <td> {drData?.experience} </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <div className="card">
                  <div className="card-body">
                    <h4 className="card-title mb-4">
                      Doctor Available Day And Time
                    </h4>
                    <hr />
                    <p>Available Day</p>
                    {drData?.day_of_week ? (
                      drData.day_of_week.map((day, index) => (
                        <span
                          key={index}
                          className="badge bg-info font-size-15 my-2"
                        >
                          {day?.day_of_week_name}
                        </span>
                      ))
                    ) : (
                      <span className="text-danger">No available days</span>
                    )}
                    <hr />
                    <p>Available Time</p>
                    {drData?.time_slots?.length ? (
                      <table className="table table-striped">
                        <thead>
                          <tr>{/* <th scope="col">Available Time</th> */}</tr>
                        </thead>
                        <tbody>
                          {drData.time_slots.map((time, index) => (
                            <tr key={index}>
                              <td className="badge bg-info font-size-15 my-2 white-text">
                                {time?.time_slot}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <span className="text-danger">
                        No available time slots
                      </span>
                    )}
                  </div>
                </div>
                <div className="card">
                  <div className="card-body">
                    <h4 className="card-title mb-4">
                      {" "}
                      Doctor Ratings and Comments
                    </h4>
                    <div className="doctor-rating">
                      <h3>Dr. John Doe</h3>
                      <div className="rating">
                        <div className="stars">
                          <span>★</span>
                          <span>★</span>
                          <span>★</span>
                          <span>★</span>
                          <span>☆</span>
                        </div>
                        <span>(4.0)</span>
                      </div>
                      <div className="comments">
                        <div className="comment">
                          <p>
                            <strong>Jane Smith:</strong> Excellent doctor! Very
                            attentive and knowledgeable.
                          </p>
                        </div>
                        <div className="comment">
                          <p>
                            <strong>Michael Brown:</strong> Great experience,
                            felt very comfortable during the consultation.
                          </p>
                        </div>
                        <div className="comment">
                          <p>
                            <strong>David Brown:</strong> Great experience, felt
                            very comfortable during the consultation.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-8">
            <div className="row">
              <div className="col-lg-6">
                <div className="card card-body mb-4">
                  <article className="icontext">
                    <div className="text">
                      <h6 className="mb-1 card-title">Monthly Appointments</h6>
                      <span>{docterAppointment?.length}</span>
                    </div>
                    <span className="icon icon-sm rounded-circle bg-primary-light">
                      <Icon
                        icon="streamline:waiting-appointments-calendar"
                        width="24"
                        height="24"
                        style={{ color: "white" }}
                      />
                    </span>
                  </article>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="card card-body mb-4">
                  <article className="icontext">
                    <div className="text">
                      <h6 className="mb-1 card-title">
                        Consultations this Month
                      </h6>
                      <span>0</span>
                    </div>
                    <span className="icon icon-sm rounded-circle bg-primary-light">
                      <Icon
                        icon="streamline:waiting-appointments-calendar-solid"
                        width="24"
                        height="24"
                        style={{ color: "white" }}
                      />
                    </span>
                  </article>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="card card-body mb-4">
                  <article className="icontext">
                    <div className="text">
                      <h6 className="mb-1 card-title">Upcoming Appointments</h6>
                      <span>$0</span>
                    </div>
                    <span className="icon icon-sm rounded-circle bg-primary-light">
                      <Icon
                        icon="material-symbols:event-upcoming-outline-sharp"
                        width="24"
                        height="24"
                        style={{ color: "white" }}
                      />
                    </span>
                  </article>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="card card-body mb-4">
                  <article className="icontext">
                    <div className="text">
                      <h6 className="mb-1 card-title">Monthly Income</h6>
                      <span>$100</span>
                    </div>
                    <span className="icon icon-sm rounded-circle bg-primary-light">
                      <i
                        className="fa-regular fa-box"
                        style={{ color: "white" }}
                      ></i>
                    </span>
                  </article>
                </div>
              </div>
              <div className="space_class"></div>
              <div className="col-12">
                <div className="card">
                  <div className="card-body">
                    <ul
                      className="nav nav-tabs nav-tabs-custom nav-justified"
                      role="tablist"
                    >
                      <li className="nav-item" role="presentation">
                        <a
                          className={`nav-link ${
                            activeTab === "AppointmentList" ? "active" : ""
                          }`}
                          data-bs-toggle="tab"
                          href="#AppointmentList"
                          role="tab"
                          aria-selected={activeTab === "AppointmentList"}
                          onClick={() => handleTabChange("AppointmentList")}
                        >
                          <span className="d-block d-sm-none">
                            <i className="far fa-user"></i>
                          </span>
                          <span className="d-none d-sm-block">
                            Appointment List
                          </span>
                        </a>
                      </li>
                      <li className="nav-item" role="presentation">
                        <a
                          className={`nav-link ${
                            activeTab === "PrescriptionList" ? "active" : ""
                          }`}
                          data-bs-toggle="tab"
                          href="#PrescriptionList"
                          role="tab"
                          aria-selected={activeTab === "PrescriptionList"}
                          onClick={() => handleTabChange("PrescriptionList")}
                        >
                          <span className="d-block d-sm-none">
                            <i className="far fa-envelope"></i>
                          </span>
                          <span className="d-none d-sm-block">
                            Consultation List
                          </span>
                        </a>
                      </li>
                      {/* <li className="nav-item" role="presentation">
                        <a
                          className={`nav-link ${
                            activeTab === "Invoices" ? "active" : ""
                          }`}
                          data-bs-toggle="tab"
                          href="#Invoices"
                          role="tab"
                          aria-selected={activeTab === "Invoices"}
                          onClick={() => handleTabChange("Invoices")}
                        >
                          <span className="d-block d-sm-none">
                            <i className="fas fa-cog"></i>
                          </span>
                          <span className="d-none d-sm-block">Invoices</span>
                        </a>
                      </li> */}
                    </ul>

                    <div className="tab-content p-3 text-muted">
                      <div
                        className={`tab-pane ${
                          activeTab === "AppointmentList" ? "active show" : ""
                        }`}
                        id="AppointmentList"
                        role="tabpanel"
                      >
                        <div style={{ overflowX: "auto" }}>
                          <table
                            className="table table-bordered dt-responsive nowrap"
                            style={{
                              borderCollapse: "collapse",
                              borderSpacing: "0",
                              width: "100%",
                            }}
                          >
                            <thead>
                              <tr>
                                <th>Patient Name</th>
                                <th> Category</th>
                                <th>Appointment Type</th>
                                <th>Notes</th>
                                <th>Date</th>
                                <th>Time</th>
                                <th>Fee</th>
                                <th>Status</th>
                                <th>
                                  <button
                                    className="edit_btn"
                                    onClick={handleUpdateStatuse}
                                  >
                                    Edit Status
                                  </button>
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {docterAppointment?.map((item, index) => (
                                <tr key={index}>
                                  <th>{item?.patient}</th>
                                  <th>{item?.consultation_category}</th>
                                  <th>{item?.appointment_type}</th>
                                  <th>{item?.notes}</th>
                                  <th>{item?.appointment_date}</th>
                                  <th>{item?.time_slot}</th>
                                  <th>{item?.amount}</th>
                                  <th>{item?.status}</th>
                                  <th>
                                    <select
                                      className="form-control"
                                      tabIndex="3"
                                      name="status"
                                      value={
                                        selectedId === item?.id
                                          ? selectedStatus
                                          : ""
                                      }
                                      onChange={(e) =>
                                        handleStatusChange(e, item?.id)
                                      }
                                    >
                                      <option value="" disabled="">
                                        Select Status --
                                      </option>
                                      <option value="Booked">Booked</option>
                                      <option value="Confirmed">
                                        Confirmed
                                      </option>
                                      <option value="Completed">
                                        Completed
                                      </option>
                                      <option value="Cancelled">
                                        Cancelled
                                      </option>
                                    </select>
                                  </th>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        <div className="col-md-12 text-center mt-3">
                          <div className="d-flex justify-content-start">
                            Showing to of 0 entries
                          </div>
                          <div className="d-flex justify-content-end"></div>
                        </div>
                      </div>

                      <div
                        className={`tab-pane ${
                          activeTab === "PrescriptionList" ? "active show" : ""
                        }`}
                        id="PrescriptionList"
                        role="tabpanel"
                      >
                        <div style={{ overflowX: "auto" }}>
                          <table
                            className="table table-bordered dt-responsive nowrap"
                            style={{
                              borderCollapse: "collapse",
                              borderSpacing: "0",
                              width: "100%",
                            }}
                          >
                            <thead>
                              <tr>
                                <th>Sr. No</th>
                                <th>Patient Name</th>
                                <th>Date</th>
                                <th>Option</th>
                              </tr>
                            </thead>
                            <tbody></tbody>
                          </table>
                        </div>
                        <div className="col-md-12 text-center mt-3">
                          <div className="d-flex justify-content-start">
                            Showing to of 0 entries
                          </div>
                          <div className="d-flex justify-content-end"></div>
                        </div>
                      </div>

                      {/* <div
                        className={`tab-pane ${
                          activeTab === "Invoices" ? "active show" : ""
                        }`}
                        id="Invoices"
                        role="tabpanel"
                      >
                        <div style={{ overflowX: "auto" }}>
                          <table
                            className="table table-bordered dt-responsive nowrap"
                            style={{
                              borderCollapse: "collapse",
                              borderSpacing: "0",
                              width: "100%",
                            }}
                          >
                            <thead>
                              <tr>
                                <th>Sr. No</th>
                                <th>Patient Name</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Option</th>
                              </tr>
                            </thead>
                            <tbody></tbody>
                          </table>
                        </div>
                        <div className="col-md-12 text-center mt-3">
                          <div className="d-flex justify-content-start">
                            Showing to of 0 entries
                          </div>
                          <div className="d-flex justify-content-end"></div>
                        </div>
                      </div> */}
                    </div>
                  </div>
                </div>
              </div>
              {/* 
              Second Tabse */}
              {/* <div className="col-12">
                <div className="card">
                  <div className="card-body">
                    <ul
                      className="nav nav-tabs nav-tabs-custom nav-justified"
                      role="tablist"
                    >
                      <li className="nav-item" role="presentation">
                        <a
                          className={`nav-link ${
                            activeTab1 === "DoctorsServicesList" ? "active" : ""
                          }`}
                          data-bs-toggle="tab"
                          href="#DoctorsServicesList"
                          role="tab"
                          aria-selected={activeTab1 === "DoctorsServicesList"}
                          onClick={() =>
                            handleTabChanges("DoctorsServicesList")
                          }
                        >
                          <span className="d-block d-sm-none">
                            <i className="far fa-user"></i>
                          </span>
                          <span className="d-none d-sm-block">
                            Doctors Services List
                          </span>
                        </a>
                      </li>
                      <li className="nav-item" role="presentation">
                        <a
                          className={`nav-link ${
                            activeTab1 === "ManageCommission" ? "active" : ""
                          }`}
                          data-bs-toggle="tab"
                          href="#ManageCommission"
                          role="tab"
                          aria-selected={activeTab1 === "ManageCommission"}
                          onClick={() => handleTabChanges("ManageCommission")}
                        >
                          <span className="d-block d-sm-none">
                            <i className="far fa-envelope"></i>
                          </span>
                          <span className="d-none d-sm-block">
                            Manage Commission
                          </span>
                        </a>
                      </li>
                      <li className="nav-item" role="presentation">
                        <a
                          className={`nav-link ${
                            activeTab1 === "Billing" ? "active" : ""
                          }`}
                          data-bs-toggle="tab"
                          href="#Billing"
                          role="tab"
                          aria-selected={activeTab1 === "Billing"}
                          onClick={() => handleTabChanges("Billing")}
                        >
                          <span className="d-block d-sm-none">
                            <i className="fas fa-cog"></i>
                          </span>
                          <span className="d-none d-sm-block">Billing</span>
                        </a>
                      </li>
                    </ul>

                    <div className="tab-content p-3 text-muted">
                      <div
                        className={`tab-pane ${
                          activeTab1 === "DoctorsServicesList"
                            ? "active show"
                            : ""
                        }`}
                        id="DoctorsServicesList"
                        role="tabpanel"
                      >
                        <div style={{ overflowX: "auto" }}>
                          <table
                            className="table table-bordered dt-responsive nowrap"
                            style={{
                              borderCollapse: "collapse",
                              borderSpacing: "0",
                              width: "100%",
                            }}
                          >
                            <thead>
                              <tr>
                                <th>Sr. No</th>
                                <th>Services</th>
                                <th>Fee</th>
                              </tr>
                            </thead>
                            <tbody>
                              {DrServices?.map((item, index) => (
                                <tr key={index}>
                                  <th>{index + 1}</th>
                                  <th>{item?.consultation_category}</th>
                                  <th>{item?.fee}</th>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                      <div
                        className={`tab-pane ${
                          activeTab1 === "ManageCommission" ? "active show" : ""
                        }`}
                        id="ManageCommission"
                        role="tabpanel"
                      >
                        <div style={{ overflowX: "auto" }}>
                          <table
                            className="table table-bordered dt-responsive nowrap"
                            style={{
                              borderCollapse: "collapse",
                              borderSpacing: "0",
                              width: "100%",
                            }}
                          >
                            <thead>
                              <tr>
                                <th>Sr. No</th>
                                <th>Patient Name</th>
                                <th>Date</th>
                                <th>Option</th>
                              </tr>
                            </thead>
                            <tbody></tbody>
                          </table>
                        </div>
                        <div className="col-md-12 text-center mt-3">
                          <div className="d-flex justify-content-start">
                            Showing to of 0 entries
                          </div>
                          <div className="d-flex justify-content-end"></div>
                        </div>
                      </div>
                      <div
                        className={`tab-pane ${
                          activeTab1 === "Billing" ? "active show" : ""
                        }`}
                        id="Billing"
                        role="tabpanel"
                      >
                        <div style={{ overflowX: "auto" }}>
                          <table
                            className="table table-bordered dt-responsive nowrap"
                            style={{
                              borderCollapse: "collapse",
                              borderSpacing: "0",
                              width: "100%",
                            }}
                          >
                            <thead>
                              <tr>
                                <th>Sr. No</th>
                                <th>Patient Name</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Option</th>
                              </tr>
                            </thead>
                            <tbody></tbody>
                          </table>
                        </div>
                        <div className="col-md-12 text-center mt-3">
                          <div className="d-flex justify-content-start">
                            Showing to of 0 entries
                          </div>
                          <div className="d-flex justify-content-end"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div> */}

              <div className="col-12">
                <div className="card">
                  <div className="calendar-header">
                    <h3 className="heading_calendar">
                      Appointment Calendar - {currentMonth} {currentYear}
                    </h3>
                    <div className="butn_boxes_btn">
                      <button onClick={prevMonth} className="edit_btn">
                        <Icon
                          icon="mingcute:arrow-left-fill"
                          width="24"
                          height="24"
                          style={{ color: "white" }}
                          className="left_iconse"
                        />
                        Previous Month
                      </button>
                      <button onClick={nextMonth} className="edit_btn">
                        Next Month
                        <Icon
                          icon="mingcute:arrow-right-fill"
                          width="24"
                          height="24"
                          style={{ color: "white" }}
                          className="right_iconse"
                        />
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
              {/* <div className="col-12">
                <div className="card">
                  <h3 className="heading_calendar">
                    Appointment Calendar - {currentMonth} {currentYear}
                  </h3>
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
              </div> */}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
