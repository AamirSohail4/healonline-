import { useContext, useState } from "react";
import { AddressContext } from "../../context/AddressContext";
import axios from "axios";
import { Navigate, useNavigate } from "react-router-dom";
import { MyAccountContext } from "../../context/AccountContext";

export const AddCity = () => {
  const { userToken } = useContext(MyAccountContext);

  const { country, CitiesDisplay } = useContext(AddressContext);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [cityName, setCityName] = useState("");
  const navigate = useNavigate();
  const [isActive, setIsActive] = useState(false); // Assuming isActive is a checkbox state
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
  const handleCountryChange = (event) => {
    const selectedId = event.target.value;
    setSelectedCountry(selectedId);
  };

  const handleCitySubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }
    const data = {
      country_id: selectedCountry,
      name: cityName,
      isActive: isActive, // Include isActive in your data object if needed
    };

    try {
      const response = await axios.post(
        "http://51.112.24.26:3000/setup/city/add",
        data
      );

      console.log("Response from API:", response.data);
      alert("Record added successfully!");
      CitiesDisplay();
      navigate("/cities");
    } catch (error) {
      if (error.response && error.response.status === 500) {
        alert("Duplicate entry");
      } else {
        console.error("Error while posting data:", error);
      }
    }
  };
  const handleSaveAndAddMore = async (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }
    const data = {
      country_id: selectedCountry,
      name: cityName,
      isActive: isActive, // Include isActive in your data object if needed
    };

    try {
      const response = await axios.post(
        "http://51.112.24.26:3000/setup/city/add",
        data
      );

      console.log("Response from API:", response.data);
      alert("Record added successfully!");
      CitiesDisplay();
      setCityName(""); // Clear city name input
      // Optionally, clear or reset other form inputs or state
    } catch (error) {
      if (error.response && error.response.status === 500) {
        alert("Duplicate entry");
      } else {
        console.error("Error while posting data:", error);
      }
    }
  };

  const handleCancel = () => {
    navigate("/cities");
  };
  if (!userToken) {
    return <Navigate to="/login" replace />;
  }
  return (
    <main className="main-wrap">
      <section className="content-main">
        <div className="content-header">
          <div>
            <h4 className="mb-0 font-size-18">Add New City</h4>
            <div className="btn_eidit">
              <br />

              <a href="cities" className="btn_eidit_tag">
                <i
                  className="fa-solid fa-arrow-left"
                  style={{ color: "white", marginRight: "9px" }}
                ></i>
                Back to City List
              </a>
            </div>
          </div>
          <div>
            <a className="content-title card-title">Dashboard/add City</a>
          </div>
        </div>
        <div className="content-header mobile">
          <div>
            <h4 className="mb-0 font-size-18">Add New City</h4>
            <div className="btn_eidit">
              <br />

              <a href="cities" className="btn_eidit_tag">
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
                        className={`custom-select customeClass ${
                          errors.selectedCountry ? "is-invalid" : ""
                        }`}
                        value={selectedCountry}
                        onChange={handleCountryChange}
                      >
                        {country?.map((countryItem) => (
                          <option key={countryItem.id} value={countryItem.id}>
                            {countryItem.name}
                          </option>
                        ))}
                      </select>
                      {errors.selectedCountry && (
                        <div className="invalid-feedback">
                          {errors.selectedCountry}
                        </div>
                      )}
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
                    <div className="col-md-12 add_icons">
                      <button
                        type="submit"
                        className="btn btn-danger mr-custom"
                        onClick={handleCancel}
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="btn btn-primary mr-custom"
                        onClick={handleCitySubmit}
                      >
                        Save
                      </button>
                      <button
                        type="submit"
                        className="btn btn-primary mr-1"
                        onClick={handleSaveAndAddMore}
                      >
                        + Save and Add More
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
