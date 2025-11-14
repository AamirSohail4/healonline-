import { useContext, useState } from "react";
import { AddressContext } from "../../context/AddressContext";
import axios from "axios";
import { Navigate, useNavigate } from "react-router-dom";
import { MyAccountContext } from "../../context/AccountContext";
import { DocterInfoContext } from "../../context/DocterInfoContext";
export const AddPatient = () => {
  const { userToken } = useContext(MyAccountContext);
  const navigate = useNavigate();
  const { city, country } = useContext(AddressContext);
  const { PatinentInfoDisplay } = useContext(DocterInfoContext);
  // const [selectedLanguageId, setSelectedLaguageID] = useState("");
  const [selectedCityId, setSelectedCityID] = useState("");
  const [selectedCountryId, setSelectedCountryID] = useState("");
  const [seletedGender, setSelectedGender] = useState("");
  const [selectedImg, setSelectedImg] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [contactNo, setContact] = useState("");
  const [password, setPasswrod] = useState("");
  const [password2, setCPasswrod] = useState("");

  const [dateofBirth, setDateofBirth] = useState("");

  const [currentAddress, setCurrentAddres] = useState("");
  const [errors, setErrors] = useState({});

  const handleCityChange = (event) => {
    setSelectedCityID(event.target.value);
  };

  const handleCountryChange = (event) => {
    setSelectedCountryID(event.target.value);
  };

  const handleGenderChange = (event) => {
    setSelectedGender(event.target.value);
  };
  const handleImageChange = (event) => {
    const selectedFile = event.target.files[0];
    setSelectedImg(selectedFile);
    setImagePreviewUrl(URL.createObjectURL(selectedFile));
  };
  console.log(
    "The Response of Selected selectedCountryId ....",
    selectedCountryId
  );

  const validateForm = () => {
    const newErrors = {};
    const nameRegex = /^[A-Za-z.\s]+$/; // Regex to allow letters, dots, and spaces
    // Regex for only letters
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/; // Regex for valid email
    const passwordRegex = /^.{6,}$/; // Regex for valid password
    const contactNoRegex = /^.{11,13}$/;

    if (!firstName) {
      newErrors.firstName = "First Name is required";
    } else if (!nameRegex.test(firstName)) {
      newErrors.firstName = "First Name can only contain letters";
    }

    if (!lastName) {
      newErrors.lastName = "Last Name is required";
    } else if (!nameRegex.test(lastName)) {
      newErrors.lastName = "Last Name can only contain letters";
    }

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Invalid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    } else if (!passwordRegex.test(password)) {
      newErrors.password = "Password minimum Lenght is 6 ";
    }

    if (!contactNo) {
      newErrors.contactNo = "Contact Number is required";
    } else if (!contactNoRegex.test(contactNo)) {
      newErrors.contactNo = "Contact Number must be exactly 12 characters long";
    }
    if (!password2) {
      newErrors.password2 = "Confirm Password is required";
    } else if (password !== password2) {
      newErrors.password2 = "Passwords do not match";
    }

    if (!dateofBirth) {
      newErrors.dateofBirth = "Date of Birth is required";
    }

    if (!currentAddress) {
      newErrors.currentAddress = "Current Address is required";
    }

    if (!selectedCountryId) {
      newErrors.selectedCountryId = "Country is required";
    }

    if (!selectedCityId) {
      newErrors.selectedCityId = "City is required";
    }

    if (!seletedGender) {
      newErrors.seletedGender = "Gender is required";
    }

    if (!selectedImg) {
      newErrors.selectedImg = "Image is required";
    }
    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleCitySubmit = async (event) => {
    event.preventDefault();
    if (!validateForm()) {
      return;
    }
    const formData = new FormData();

    formData.append("first_name", firstName);
    formData.append("last_name", lastName);
    formData.append("gender", seletedGender);
    formData.append("email", email);
    formData.append("phone_number", contactNo);
    formData.append("address", currentAddress);
    formData.append("country_id", selectedCountryId);
    formData.append("city_id", selectedCityId);
    formData.append("password", password);
    formData.append("password2", password2);
    formData.append("img", selectedImg);
    formData.append("date_of_birth", dateofBirth);

    try {
      const response = await axios.post(
        "http://51.112.24.26:3000/admin/patients/add",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Response from API:", response.data);
      alert("Record added successfully!");
      navigate("/patientList");
      PatinentInfoDisplay();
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
    const formData = new FormData();

    formData.append("first_name", firstName);
    formData.append("last_name", lastName);
    formData.append("gender", seletedGender);
    formData.append("email", email);
    formData.append("phone_number", contactNo);
    formData.append("address", currentAddress);
    formData.append("country_id", selectedCountryId);
    formData.append("city_id", selectedCityId);
    formData.append("password", password);
    formData.append("password2", password2);
    formData.append("img", selectedImg);
    formData.append("date_of_birth", dateofBirth);

    try {
      const response = await axios.post(
        "http://51.112.24.26:3000/admin/patients/add",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Response from API:", response.data);
      alert("Record added successfully!");
      PatinentInfoDisplay();

      setContact("");
      setFirstName("");
      setLastName("");
      setPasswrod("");
      setCPasswrod("");
      setEmail("");
      setSelectedCityID("");
      setSelectedCountryID("");
      setSelectedGender("");
      setSelectedImg(null);
      setCurrentAddres("");
      setDateofBirth("");
    } catch (error) {
      if (error.response && error.response.status === 500) {
        alert("Duplicate entry");
      } else {
        console.error("Error while posting data:", error);
      }
    }
  };
  const handleCancel = () => {
    navigate("/patientList");
  };
  if (!userToken) {
    return <Navigate to="/admin/login" replace />;
  }
  return (
    <main className="main-wrap">
      <section className="content-main">
        <div className="content-header">
          <div>
            <h4 className="mb-0 font-size-18">Add Patient</h4>
            <div className="btn_eidit">
              <br />

              <a href="/patientList" className="btn_eidit_tag">
                <i
                  className="fa-solid fa-arrow-left"
                  style={{ color: "white", marginRight: "9px" }}
                ></i>
                Back to Patient List
              </a>
            </div>
          </div>
          <div>
            <a className="content-title card-title">Patients/Add Patient</a>
          </div>
        </div>
        <div className="content-header mobile">
          <div>
            <h4 className="mb-0 font-size-18">Add New Patient</h4>
            <div className="btn_eidit">
              <br />

              <a href="/patientList" className="btn_eidit_tag">
                <i
                  className="fa-solid fa-arrow-left"
                  style={{ color: "white", marginRight: "9px" }}
                ></i>
                Back to Patient List
              </a>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <div className="card">
              <div className="card-body">
                <blockquote>Basic Information</blockquote>
                <form id="addtime" method="post" encType="multipart/form-data">
                  <input type="hidden" name="_token" value="" />
                  <div className="row">
                    <div className="col-md-6">
                      <div className="row">
                        <div className="col-md-12 mb-3">
                          <label className="form-label">
                            First Name
                            <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className={`form-control ${
                              errors.firstName ? "is-invalid" : ""
                            }`}
                            name="first_name"
                            id="user_name"
                            tabIndex="1"
                            value={firstName}
                            placeholder="Enter Your First Name"
                            onChange={(Event) =>
                              setFirstName(Event.target.value)
                            }
                          />
                          {errors.firstName && (
                            <div className="invalid-feedback">
                              {errors.firstName}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="row">
                        <div className="mb-3 col-md-12">
                          <label>
                            Gender <span className="text-danger">*</span>
                          </label>
                          <select
                            className={`form-control ${
                              errors.seletedGender ? "is-invalid" : ""
                            }`}
                            tabIndex="3"
                            name="gender"
                            value={seletedGender}
                            onChange={handleGenderChange}
                          >
                            <option selected="" disabled="">
                              -- Select Gender --
                            </option>
                            <option value="M">Male</option>
                            <option value="F">Female</option>
                            <option value="O">Other</option>
                          </select>
                          {errors.seletedGender && (
                            <div className="invalid-feedback">
                              {errors.seletedGender}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-12 mb-3">
                          <label className="form-label">
                            password
                            <span className="text-danger">*</span>
                          </label>
                          <input
                            type="password"
                            className={`form-control ${
                              errors.password ? "is-invalid" : ""
                            }`}
                            name="password"
                            id="patientMobile"
                            tabIndex="4"
                            value={password}
                            placeholder="Enter  password"
                            onChange={(e) => setPasswrod(e.target.value)}
                          />
                          {errors.password && (
                            <div className="invalid-feedback">
                              {errors.password}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-12 mb-3">
                          <label className="form-label">
                            Date of Birth
                            <span className="text-danger">*</span>
                          </label>
                          <input
                            type="date"
                            className={`form-control ${
                              errors.dateofBirth ? "is-invalid" : ""
                            }`}
                            tabIndex="4"
                            name="date_of_birth"
                            id="patientDOB"
                            value={dateofBirth}
                            placeholder="Enter Date of Birth"
                            onChange={(e) => setDateofBirth(e.target.value)}
                          />
                          {errors.dateofBirth && (
                            <div className="invalid-feedback">
                              {errors.dateofBirth}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="row">
                        <div className="mb-3 col-md-12">
                          <label>
                            Country <span className="text-danger">*</span>
                          </label>
                          <select
                            className={`form-control ${
                              errors.selectedCountryId ? "is-invalid" : ""
                            }`}
                            tabIndex="3"
                            value={selectedCountryId}
                            onChange={handleCountryChange}
                          >
                            <option selected="" disabled="">
                              -- Select Country --
                            </option>
                            {country?.map((country) => (
                              <option key={country.id} value={country.id}>
                                {country.name}
                              </option>
                            ))}
                          </select>
                          {errors.selectedCountryId && (
                            <div className="invalid-feedback">
                              {errors.selectedCountryId}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-12 mb-3">
                          <label className="form-label">
                            Current Address
                            <span className="text-danger">*</span>
                          </label>
                          <textarea
                            id="formmessage"
                            name="address"
                            tabIndex="7"
                            className={`form-control ${
                              errors.currentAddress ? "is-invalid" : ""
                            }`}
                            rows="3"
                            value={currentAddress}
                            placeholder="Enter Current Address"
                            onChange={(e) => setCurrentAddres(e.target.value)}
                          ></textarea>
                          {errors.currentAddress && (
                            <div className="invalid-feedback">
                              {errors.currentAddress}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="row">
                        <div className="col-md-12 mb-3">
                          <label className="form-label">
                            Last Name <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className={`form-control ${
                              errors.lastName ? "is-invalid" : ""
                            }`}
                            name="last_name"
                            id="lastname"
                            tabIndex="2"
                            value={lastName}
                            placeholder="Enter Last Name"
                            onChange={(e) => setLastName(e.target.value)}
                          />
                          {errors.lastName && (
                            <div className="invalid-feedback">
                              {errors.lastName}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-12 mb-3">
                          <label className="form-label">
                            Contact Number
                            <span className="text-danger">*</span>
                          </label>
                          <input
                            type="tel"
                            className={`form-control ${
                              errors.contactNo ? "is-invalid" : ""
                            }`}
                            name="mobile"
                            id="patientMobile"
                            tabIndex="4"
                            value={contactNo}
                            placeholder="Enter Contact Number"
                            onChange={(e) => setContact(e.target.value)}
                          />
                          {errors.contactNo && (
                            <div className="invalid-feedback">
                              {errors.contactNo}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-12 mb-3">
                          <label className="form-label">
                            Confirm password
                            <span className="text-danger">*</span>
                          </label>
                          <input
                            type="password"
                            className={`form-control ${
                              errors.password2 ? "is-invalid" : ""
                            }`}
                            name="password"
                            id="patientMobile"
                            tabIndex="4"
                            value={password2}
                            placeholder="Confirm password"
                            onChange={(e) => setCPasswrod(e.target.value)}
                          />
                          {errors.password2 && (
                            <div className="invalid-feedback">
                              {errors.password2}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-12 mb-3">
                          <label className="form-label">
                            Email
                            <span className="text-danger">*</span>
                          </label>
                          <input
                            type="email"
                            className={`form-control ${
                              errors.email ? "is-invalid" : ""
                            }`}
                            name="email"
                            id="patientMobile"
                            tabIndex="4"
                            value={email}
                            placeholder="Enter Email"
                            onChange={(e) => setEmail(e.target.value)}
                          />
                          {errors.email && (
                            <div className="invalid-feedback">
                              {errors.email}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="row">
                        <div className="mb-3 col-md-12">
                          <label>
                            City <span className="text-danger">*</span>
                          </label>
                          <select
                            className={`form-control ${
                              errors.selectedCityId ? "is-invalid" : ""
                            }`}
                            tabIndex="3"
                            value={selectedCityId}
                            onChange={handleCityChange}
                          >
                            <option selected="" disabled="">
                              -- Select City --
                            </option>
                            {city?.map((city) => (
                              <option key={city.id} value={city.id}>
                                {city.name}
                              </option>
                            ))}
                            <option value="Pakistan">Karachi</option>
                          </select>
                          {errors.selectedCityId && (
                            <div className="invalid-feedback">
                              {errors.selectedCityId}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="row">
                        <div className="mb-3 col-md-12">
                          <label>
                            Image
                            <span className="text-danger">*</span>
                          </label>
                          <input
                            type="file"
                            name="selectedImg"
                            className={`form-control ${
                              errors.selectedImg ? "is-invalid" : ""
                            }`}
                            tabIndex="1"
                            onChange={handleImageChange}
                          />
                          {imagePreviewUrl && (
                            <div className="mt-3 custom_img">
                              <img src={imagePreviewUrl} alt="" />
                            </div>
                          )}
                          {errors.selectedImg && (
                            <div className="invalid-feedback">
                              {errors.selectedImg}
                            </div>
                          )}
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
