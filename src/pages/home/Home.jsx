import { useContext, useEffect, useState } from "react";

import { DocterInfoContext } from "../../context/DocterInfoContext";
import { MyAccountContext } from "../../context/AccountContext";
import { Navigate } from "react-router-dom";
import { MonthlyAppointmentsGraph } from "../../component/MonthlyAppointmentsGraph ";

export const Home = () => {
  const { userToken } = useContext(MyAccountContext);
  const { docterData, dashboardCount } = useContext(DocterInfoContext);
  const [data, setData] = useState([]);

  useEffect(() => {
    document.title = "HealOnline | Home";

    // Function to generate dates for the current week
  }, [docterData]);
  if (!userToken) {
    return <Navigate to="/admin/login" replace />;
  }
  return (
    <main className="main-wrap">
      <section className="content-main">
        <div className="content-header">
          <div>
            <h2 className="content-title card-title">Dashboard</h2>
          </div>
          <div>
            <a className="content-title card-title">Welcome to Dashboard </a>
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
                          <h5 className="text-primary">Welcome Back !</h5>
                          <p>Dashboard</p>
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
                      <div className="col-sm-12 col-lg-4 col-xl-4">
                        <div className="avatar-md profile-user-wid mb-4">
                          <img
                            src="https://doctorly-h.themesbrand.website/storage/images/users/1714409108.png"
                            alt=""
                            className="img-thumbnail rounded-circle"
                          />
                        </div>
                        {userToken && (
                          <>
                            <h5 className="font-size-15 text-truncate extraclass">
                              Admin
                            </h5>
                            <p className="text-muted mb-0 text-truncate extraclass">
                              Super Admin
                            </p>
                          </>
                        )}
                      </div>

                      <div className="col-sm-8">
                        <div className="pt-4">
                          <div className="row">
                            <div className="col-6">
                              <a
                                href="https://doctorly-h.themesbrand.website/doctor"
                                className="mb-0 fw-medium font-size-15"
                              ></a>
                            </div>
                            <div className="col-6">
                              <a
                                href="https://doctorly-h.themesbrand.website/patient"
                                className="mb-0 fw-medium font-size-15"
                              ></a>
                            </div>
                          </div>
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
                  <article className="icontext custom_box">
                    <div className="text">
                      <h5 className="mb-1 card-title">Patients</h5>
                      <span className="count">
                        {dashboardCount?.patients_count}
                      </span>
                    </div>
                    <span className="icon icon-sm rounded-circle bg-primary-light">
                      <i
                        className="fa-solid fa-bed-pulse"
                        style={{ color: "white" }}
                      ></i>
                    </span>
                  </article>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="card card-body mb-4">
                  <article className="icontext custom_box">
                    <div className="text">
                      <h5 className="mb-1 card-title">Doctors</h5>
                      <span className="count">
                        {dashboardCount?.doctors_count}
                      </span>
                    </div>
                    <span className="icon icon-sm rounded-circle bg-primary-light">
                      <i
                        className="fa-solid fa-user-doctor"
                        style={{ color: "white" }}
                      ></i>
                    </span>
                  </article>
                </div>
              </div>
              <div className="padding-line"></div>
              <div className="col-lg-6">
                <div className="card card-body mb-4">
                  <article className="icontext custom_box">
                    <div className="text">
                      <h5 className="mb-1 card-title">Monthly Consultation</h5>
                      <span className="count">
                        {" "}
                        {dashboardCount?.monthly_consultation}
                      </span>
                    </div>
                    <span className="icon icon-sm rounded-circle bg-primary-light">
                      <i
                        className="fa-thin fa-dollar-sign"
                        style={{ color: "white" }}
                      ></i>
                    </span>
                  </article>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="card card-body mb-4">
                  <article className="icontext custom_box">
                    <div className="text">
                      <h5 className="mb-1 card-title">Upcoming Appointments</h5>
                      <span className="count">
                        {dashboardCount?.upcoming_appointments}
                      </span>
                    </div>
                    <span className="icon icon-sm rounded-circle bg-primary-light">
                      <i
                        className="fa-sharp fa-regular fa-calendar-minus"
                        style={{ color: "white" }}
                      ></i>
                    </span>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-12">
            <MonthlyAppointmentsGraph />
          </div>
        </div>
      </section>
    </main>
  );
};
