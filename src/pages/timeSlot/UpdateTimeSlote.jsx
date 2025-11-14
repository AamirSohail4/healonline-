import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { AddressContext } from "../../context/AddressContext";
import { MyAccountContext } from "../../context/AccountContext";

export const UpdateTimeSlote = () => {
  const { timeSloteDisplay } = useContext(AddressContext);
  const { userToken } = useContext(MyAccountContext);
  const [timeSlot, setTimeSlot] = useState("");
  const [isActive, setIsActive] = useState(false);
  const [timeSlotError, setTimeSlotError] = useState("");
  const [periodError, setPeriodError] = useState("");
  const [period, setPeriod] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    async function fetchPaymentModeDetails() {
      try {
        const response = await axios.get(
          `http://51.112.24.26:3000/setup/definition/get/time_slots/id/${id}`
        );
        if (response.status === 200) {
          const countryData = response?.data;

          setTimeSlot(countryData?.data[0]?.name);
        } else {
          throw new Error(
            `Failed to fetch city details: ${response.statusText}`
          );
        }
      } catch (error) {
        console.error("Failed to fetch city details:", error);
      }
    }
    fetchPaymentModeDetails();
  }, [id]);
  // console.log("Response of Edit Id of Country===>", countryData);
  const handleCityUpdate = async (event) => {
    event.preventDefault();
    let isValid = true;

    // Validate Time Slot Name
    if (!timeSlot.trim()) {
      setTimeSlotError("Please enter a Time Slot Name.");
      isValid = false;
    } else {
      setTimeSlotError("");
    }

    // Validate Time Period
    if (!period) {
      setPeriodError("Please select a time period (AM or PM).");
      isValid = false;
    } else {
      setPeriodError("");
    }

    if (!isValid) {
      return;
    }

    const data = {
      name: `${timeSlot} ${period}`,
      isActive: isActive, // Include isActive in your data object if needed
    };

    try {
      const response = await axios.patch(
        `http://51.112.24.26:3000/setup/definition/edit/time_slots/${id}`,
        data
      );

      console.log("Response from API:", response.data);
      alert("Record updated successfully!");
      timeSloteDisplay();
      navigate("/timeSloteList");
    } catch (error) {
      if (error.response && error.response.status === 500) {
        alert("Duplicate entry");
      } else {
        console.error("Error while updating data:", error);
      }
    }
  };

  const handleCancel = () => {
    navigate("/timeSloteList");
  };

  if (!userToken) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <main className="main-wrap">
      <section className="content-main">
        <div className="content-header">
          <div>
            <h4 className="mb-0 font-size-18">Edit Time Slot </h4>
            <div className="btn_eidit">
              <br />

              <a href="/timeSloteList" className="btn_eidit_tag">
                <i
                  className="fa-solid fa-arrow-left"
                  style={{ color: "white", marginRight: "9px" }}
                ></i>
                Back to Time Slot List
              </a>
            </div>
          </div>
          <div>
            <a className="content-title card-title">Dashboard/Edit Time Slot</a>
          </div>
        </div>
        <div className="content-header mobile">
          <div>
            <h4 className="mb-0 font-size-18">Edit Time Slot</h4>
            <div className="btn_eidit">
              <br />

              <a href="/timeSloteList" className="btn_eidit_tag">
                <i
                  className="fa-solid fa-arrow-left"
                  style={{ color: "white", marginRight: "9px" }}
                ></i>
                Back to Time Slot List
              </a>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <div className="card">
              <div className="card-body">
                <blockquote>Basic Information of Time Slot </blockquote>
                <form>
                  <input type="hidden" name="_token" value="" />

                  <div className="row">
                    <div className="col-md-6">
                      <div className="row">
                        <div className="col-md-12 mb-3">
                          <label
                            htmlFor="department-name"
                            className="form-label"
                          >
                            Time Slot Name
                            <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className="form-control"
                            tabIndex="1"
                            name="timeSlotName"
                            value={timeSlot}
                            placeholder="Enter Time Slot"
                          />
                          <br></br>
                          <input
                            type="time"
                            className="form-control"
                            tabIndex="1"
                            name="timeSlotName"
                            value={timeSlot}
                            onChange={(event) =>
                              setTimeSlot(event.target.value)
                            }
                            placeholder="Enter Time Slot"
                          />
                          {timeSlotError && (
                            <div className="alert alert-danger mt-2">
                              {timeSlotError}
                            </div>
                          )}

                          <br />

                          <label className="form-label">
                            Select Time Period
                          </label>
                          <select
                            className="form-control"
                            tabIndex="3"
                            name="period"
                            value={period}
                            onChange={(e) => setPeriod(e.target.value)}
                          >
                            <option selected="" disabled="">
                              -- Select Time Perio --
                            </option>
                            <option value="AM">AM</option>
                            <option value="PM">PM</option>
                          </select>
                          {periodError && (
                            <div className="alert alert-danger mt-2">
                              {periodError}
                            </div>
                          )}
                          <div className="checkbox-form">
                            <input
                              className="chekboxiner"
                              type="checkbox"
                              checked={isActive}
                              onChange={(event) =>
                                setIsActive(event.target.checked)
                              }
                            />
                            <label className="check_label">isActive?</label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-12">
                      <button
                        type="button"
                        className="btn btn-danger mr-custom"
                        onClick={handleCancel}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="btn btn-primary mr-custom"
                        onClick={handleCityUpdate}
                      >
                        Update
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
