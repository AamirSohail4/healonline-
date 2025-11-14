import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { AddressContext } from "../../context/AddressContext";
import { MyAccountContext } from "../../context/AccountContext";

export const UpdateCity = () => {
  const { userToken } = useContext(MyAccountContext);
  const { CitiesDisplay } = useContext(AddressContext);
  const [selectedCountryID, setSelectedCountryID] = useState("");
  const [selectedCountryName, setselectedCountryName] = useState("");
  const [cityName, setCityName] = useState("");
  const [isActive, setIsActive] = useState(false); // Assuming isActive is a checkbox state
  const navigate = useNavigate();
  const { id } = useParams();
  const [errors, setErrors] = useState({});
  const validateForm = () => {
    const newErrors = {};

    const nameRegex = /^[A-Za-z.\s]+$/; // Regex to allow letters, dots, and spaces

    if (!cityName) {
      newErrors.cityName = "City Name Name is required";
    } else if (!nameRegex.test(cityName)) {
      newErrors.cityName =
        "City Name can only contain letters, dots, and spaces";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };
  useEffect(() => {
    async function fetchCityDetails() {
      try {
        const response = await axios.get(
          `http://51.112.24.26:3000/setup/city/get/id/${id}`
        );
        if (response.status === 200) {
          const cityData = response?.data;
          setCityName(cityData?.data[0]?.name);
          setSelectedCountryID(cityData?.data[0]?.country_id);
          setselectedCountryName(cityData?.data[0]?.country);
        } else {
          throw new Error(
            `Failed to fetch city details: ${response.statusText}`
          );
        }
      } catch (error) {
        console.error("Failed to fetch city details:", error);
      }
    }
    fetchCityDetails();
  }, [id]);

  const handleCityUpdate = async (event) => {
    event.preventDefault();
    if (!validateForm()) {
      return;
    }
    const data = {
      country_id: selectedCountryID,
      name: cityName,
      isActive: isActive, // Include isActive in your data object if needed
    };

    try {
      const response = await axios.patch(
        `http://51.112.24.26:3000/setup/city/edit/${id}`,
        data
      );

      console.log("Response from API:", response.data);
      alert("Record updated successfully!");
      CitiesDisplay();
      navigate("/cities");
    } catch (error) {
      if (error.response && error.response.status === 500) {
        alert("Duplicate entry");
      } else {
        console.error("Error while updating data:", error);
      }
    }
  };

  const handleCancel = () => {
    navigate("/cities");
  };
  if (!userToken) {
    return <Navigate to="/admin/login" replace />;
  }
  return (
    <main className="main-wrap">
      <section className="content-main">
        <div className="content-header">
          <div>
            <h4 className="mb-0 font-size-18">Edit City </h4>
            <div className="btn_eidit">
              <br />

              <a href="/cities" className="btn_eidit_tag">
                <i
                  className="fa-solid fa-arrow-left"
                  style={{ color: "white", marginRight: "9px" }}
                ></i>
                Back to City List
              </a>
            </div>
          </div>
          <div>
            <a className="content-title card-title">Dashboard/Edit City</a>
          </div>
        </div>
        <div className="content-header mobile">
          <div>
            <h4 className="mb-0 font-size-18">Edit City</h4>
            <div className="btn_eidit">
              <br />

              <a href="/cities" className="btn_eidit_tag">
                <i
                  className="fa-solid fa-arrow-left"
                  style={{ color: "white", marginRight: "9px" }}
                ></i>
                Back to Cities List
              </a>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <div className="card">
              <div className="card-body">
                <blockquote>Basic Information of City</blockquote>
                <form>
                  <input type="hidden" name="_token" value="" />
                  <div className="row">
                    <div className="col-md-6">
                      <label className="form-label">
                        Country<span className="text-danger">*</span>
                      </label>
                      <br></br>
                      <select
                        className="custom-select customeClass"
                        value={selectedCountryName}
                      >
                        <option>{selectedCountryName}</option>
                      </select>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="row">
                        <div className="col-md-12 mb-3">
                          <label
                            htmlFor="department-name"
                            className="form-label"
                          >
                            City Name <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className={`form-control ${
                              errors.cityName ? "is-invalid" : ""
                            }`}
                            tabIndex="1"
                            name="city"
                            value={cityName}
                            onChange={(event) =>
                              setCityName(event.target.value)
                            }
                            placeholder="Enter City Name"
                          />
                          {errors.cityName && (
                            <div className="invalid-feedback">
                              {errors.cityName}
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
