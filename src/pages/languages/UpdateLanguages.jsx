import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { AddressContext } from "../../context/AddressContext";
import { MyAccountContext } from "../../context/AccountContext";

export const UpdateLanguages = () => {
  const { userToken } = useContext(MyAccountContext);
  const { LanguageDisplay } = useContext(AddressContext);
  const [language, setlanguage] = useState("");
  const [isActive, setIsActive] = useState(false);
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const { id } = useParams();

  const validateForm = () => {
    const newErrors = {};
    const nameRegex = /^[A-Za-z.\s]+$/; // Regex to allow letters, dots, and spaces
    // Regex for only letters

    if (!language) {
      newErrors.language = "First Name is required";
    } else if (!nameRegex.test(language)) {
      newErrors.language = "First Name can only contain letters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    async function fetchPaymentModeDetails() {
      try {
        const response = await axios.get(
          `http://51.112.24.26:3000/setup/definition/get/languages/id/${id}`
        );
        if (response.status === 200) {
          const countryData = response?.data;

          setlanguage(countryData?.data[0]?.name);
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
    if (!validateForm()) {
      return;
    }
    const data = {
      name: language,
      isActive: isActive,
    };

    try {
      const response = await axios.patch(
        `http://51.112.24.26:3000/setup/definition/edit/languages/${id}`,
        data
      );

      console.log("Response from API:", response.data);
      alert("Record updated successfully!");
      LanguageDisplay();
      navigate("/languageList");
    } catch (error) {
      if (error.response && error.response.status === 500) {
        alert("Duplicate entry");
      } else {
        console.error("Error while updating data:", error);
      }
    }
  };

  const handleCancel = () => {
    navigate("/languageList");
  };
  if (!userToken) {
    return <Navigate to="/login" replace />;
  }
  return (
    <main className="main-wrap">
      <section className="content-main">
        <div className="content-header">
          <div>
            <h4 className="mb-0 font-size-18">Edit Language </h4>
            <div className="btn_eidit">
              <br />

              <a href="/languageList" className="btn_eidit_tag">
                <i
                  className="fa-solid fa-arrow-left"
                  style={{ color: "white", marginRight: "9px" }}
                ></i>
                Back to Language List
              </a>
            </div>
          </div>
          <div>
            <a className="content-title card-title">Dashboard/Edit Language</a>
          </div>
        </div>
        <div className="content-header mobile">
          <div>
            <h4 className="mb-0 font-size-18">Edit Language</h4>
            <div className="btn_eidit">
              <br />

              <a href="/languageList" className="btn_eidit_tag">
                <i
                  className="fa-solid fa-arrow-left"
                  style={{ color: "white", marginRight: "9px" }}
                ></i>
                Back to Languages List
              </a>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <div className="card">
              <div className="card-body">
                <blockquote>Basic Information of Language Mode</blockquote>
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
                            Language Name
                            <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className={`form-control ${
                              errors.language ? "is-invalid" : ""
                            }`}
                            tabIndex="1"
                            name="city"
                            value={language}
                            onChange={(event) =>
                              setlanguage(event.target.value)
                            }
                            placeholder="Enter Language Name "
                          />
                          {errors.language && (
                            <div className="invalid-feedback">
                              {errors.language}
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
