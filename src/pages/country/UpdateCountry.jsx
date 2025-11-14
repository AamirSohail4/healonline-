import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { AddressContext } from "../../context/AddressContext";
import { MyAccountContext } from "../../context/AccountContext";

export const UpdateCountry = () => {
  const { userToken } = useContext(MyAccountContext);
  const { CountryDisplay } = useContext(AddressContext);
  const [phoneCode, setPhoneCode] = useState("");
  const [countryName, setCountryName] = useState("");
  const [isActive, setIsActive] = useState(false); // Assuming isActive is a checkbox state
  const navigate = useNavigate();
  const { id } = useParams();
  const [errors, setErrors] = useState({});
  const validateForm = () => {
    const newErrors = {};

    const nameRegex = /^[A-Za-z.\s]+$/; // Regex to allow letters, dots, and spaces
    const phoneCodeRegex = /^\+\d{1,4}$/; // Regex for phone codes like +987

    if (!countryName) {
      newErrors.countryName = "Country Name is required";
    } else if (!nameRegex.test(countryName)) {
      newErrors.countryName =
        "Country Name can only contain letters, dots, and spaces";
    }

    if (!phoneCode) {
      newErrors.phoneCode = "Phone Code is required";
    } else if (!phoneCodeRegex.test(phoneCode)) {
      newErrors.phoneCode = "Phone Code must be in the format +123";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };
  useEffect(() => {
    async function fetchCityDetails() {
      try {
        const response = await axios.get(
          `http://51.112.24.26:3000/setup/country/get/id/${id}`
        );
        if (response.status === 200) {
          const countryData = response?.data;

          setCountryName(countryData?.data[0]?.name);
          setPhoneCode(countryData?.data[0]?.phone_code);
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
  if (!userToken) {
    return <Navigate to="/admin/login" replace />;
  }
  // console.log("Response of Edit Id of Country===>", countryData);
  const handleCityUpdate = async (event) => {
    event.preventDefault();
    if (!validateForm()) {
      return;
    }
    const data = {
      phone_code: phoneCode,
      name: countryName,
      isActive: isActive,
    };

    try {
      const response = await axios.patch(
        `http://51.112.24.26:3000/setup/country/edit/${id}`,
        data
      );

      console.log("Response from API:", response.data);
      alert("Record updated successfully!");
      CountryDisplay();
      navigate("/countries");
    } catch (error) {
      if (error.response && error.response.status === 500) {
        alert("Duplicate entry");
      } else {
        console.error("Error while updating data:", error);
      }
    }
  };

  const handleCancel = () => {
    navigate("/countries");
  };

  return (
    <main className="main-wrap">
      <section className="content-main">
        <div className="content-header">
          <div>
            <h4 className="mb-0 font-size-18">Edit Country Name</h4>
            <div className="btn_eidit">
              <br />

              <a href="/countries" className="btn_eidit_tag">
                <i
                  className="fa-solid fa-arrow-left"
                  style={{ color: "white", marginRight: "9px" }}
                ></i>
                Back to Country List
              </a>
            </div>
          </div>
          <div>
            <a className="content-title card-title">Dashboard/Edit Country</a>
          </div>
        </div>
        <div className="content-header mobile">
          <div>
            <h4 className="mb-0 font-size-18">Edit Country</h4>
            <div className="btn_eidit">
              <br />

              <a href="/countries" className="btn_eidit_tag">
                <i
                  className="fa-solid fa-arrow-left"
                  style={{ color: "white", marginRight: "9px" }}
                ></i>
                Back to Countries List
              </a>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <div className="card">
              <div className="card-body">
                <blockquote>Basic Information of Country</blockquote>
                <form>
                  <input type="hidden" name="_token" value="" />

                  <div className="row">
                    <div className="col-md-6">
                      <div className="col-md-12 mb-3">
                        <label htmlFor="department-name" className="form-label">
                          phone_code <span className="text-danger">*</span>
                        </label>
                        <input
                          type="text"
                          className={`form-control ${
                            errors.phoneCode ? "is-invalid" : ""
                          }`}
                          tabIndex="1"
                          name="country"
                          value={phoneCode}
                          onChange={(event) => setPhoneCode(event.target.value)}
                          placeholder="Enter Country phone_code"
                        />
                        {errors.phoneCode && (
                          <div className="invalid-feedback">
                            {errors.phoneCode}
                          </div>
                        )}
                      </div>
                      <div className="row">
                        <div className="col-md-12 mb-3">
                          <label
                            htmlFor="department-name"
                            className="form-label"
                          >
                            Country Name <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className={`form-control ${
                              errors.countryName ? "is-invalid" : ""
                            }`}
                            tabIndex="1"
                            name="country Name"
                            value={countryName}
                            onChange={(event) =>
                              setCountryName(event.target.value)
                            }
                            placeholder="Enter Country Name"
                          />
                          {errors.countryName && (
                            <div className="invalid-feedback">
                              {errors.countryName}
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
