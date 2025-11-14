import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import productImg from "../../assets/imgs/brands/patient.png";
import { MyAccountContext } from "../../context/AccountContext";

export const PatientProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userToken } = useContext(MyAccountContext);
  const [activeTab, setActiveTab] = useState("AppointmentList");
  const [patientData, setPatientData] = useState([]);
  const [patientAppintment, SetPatientAppointment] = useState([]);

  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleStatusChange = (event, id) => {
    setSelectedStatus(event.target.value);
    setSelectedId(id);
  };

  const handleUpdateStatuse = async (event) => {
    event.preventDefault();

    const formData = new FormData();
    formData.append("status", selectedStatus);
    formData.append("reason", "Test Notes");
    try {
      const response = await axios.patch(
        `http://51.112.24.26:3000/admin/patients/appointment/update_status/${id}/${selectedId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      console.log("Response from API:", response.data);
      alert("Record Updated successfully!");
      PatientAppointmentDetails();
    } catch (error) {
      if (error.response && error.response.status === 500) {
        alert("Duplicate entry");
      } else {
        console.error("Error while posting data:", error);
      }
    }
  };

  const PatientAppointmentDetails = async () => {
    try {
      const response = await axios.get(
        `http://51.112.24.26:3000/admin/patients/appointment/get/${id}/ALL`
      );
      if (response.status === 200) {
        const appointmentData = response.data;
        SetPatientAppointment(appointmentData?.data);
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
    async function PatientDetails() {
      try {
        const response = await axios.get(
          `http://51.112.24.26:3000/admin/patients/get/${id}`
        );
        if (response.status === 200) {
          const PatientData = response?.data;
          console.log("patientData Aamir", PatientData?.data[0]);
          setPatientData(PatientData?.data[0]);
          throw new Error(
            `Failed to fetch city details: ${response.statusText}`
          );
        }
      } catch (error) {
        console.error("Failed to fetch city details:", error);
      }
    }

    PatientDetails();
    PatientAppointmentDetails();
  }, [id]);

  if (!userToken) {
    return <Navigate to="/admin/login" replace />;
  }
  return (
    <main className="main-wrap">
      <section className="content-main">
        <div className="content-header">
          <div>
            <h4 className="mb-0 font-size-18">Patient Profile</h4>
          </div>
          <div>
            <a className="content-title card-title">Patient Information</a>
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
                          <h5 className="text-primary">Patient Information</h5>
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
                          {patientData?.image_path ? (
                            <>
                              <img
                                className="profileImage"
                                src={`http://51.112.24.26:3000/${patientData?.image_path}`} // Correct interpolation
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
                          {patientData?.first_name}
                        </h5>
                      </div>
                      <div className="col-sm-8">
                        <div className="pt-4">
                          <div className="row mt-4">
                            <div className="btn_eidit">
                              <button
                                onClick={() => navigate(`/updatePatient/${id}`)}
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
                              {patientData?.first_name} {patientData?.last_name}
                            </td>
                          </tr>
                          <tr>
                            <th scope="row">Contact No:</th>
                            <td> {patientData?.phone_number} </td>
                          </tr>
                          <tr>
                            <th scope="row">Email:</th>
                            <td> {patientData?.email}</td>
                          </tr>
                          <tr>
                            <th scope="row">Gender:</th>
                            <td> {patientData?.gender_desc} </td>
                          </tr>
                          <tr>
                            <th scope="row">Country:</th>
                            <td> {patientData?.country}</td>
                          </tr>
                          <tr>
                            <th scope="row">City:</th>
                            <td>{patientData?.city}</td>
                          </tr>
                          <tr>
                            <th scope="row">Address:</th>
                            <td>{patientData?.address}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-8">
            <div className="row">
              <div className="col-lg-4">
                <div className="card card-body mb-4">
                  <article className="icontext">
                    <div className="text">
                      <h6 className="mb-1 card-title">Appointments</h6>
                      <span>{patientAppintment?.length}</span>
                    </div>
                    <span className="icon icon-sm rounded-circle bg-primary-light">
                      {" "}
                      <i
                        className="fa-regular fa-circle-check"
                        style={{ color: "white" }}
                      ></i>
                    </span>
                  </article>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="card card-body mb-4">
                  <article className="icontext">
                    <div className="text">
                      <h6 className="mb-1 card-title">
                        Cancelled Appointments
                      </h6>
                      <span>$0</span>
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
              <div className="col-lg-4">
                <div className="card card-body mb-4">
                  <article className="icontext">
                    <div className="text">
                      <h6 className="mb-1 card-title">Pending Bills</h6>
                      <span>0</span>
                    </div>
                    <span className="icon icon-sm rounded-circle bg-primary-light">
                      <i
                        className="fa-solid fa-hourglass"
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
                            Prescription List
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
                                <th>Dr Name</th>
                                <th>Consultation Category</th>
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
                              {patientAppintment?.map((item, index) => (
                                <tr key={index}>
                                  <th>{item?.doctor}</th>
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
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
