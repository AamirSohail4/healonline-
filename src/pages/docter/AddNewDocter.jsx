import { useContext, useState } from "react";
import { AddressContext } from "../../context/AddressContext";
import axios from "axios";
import { Navigate, useNavigate } from "react-router-dom";
import { MyAccountContext } from "../../context/AccountContext";
import { DocterInfoContext } from "../../context/DocterInfoContext";

export const AddNewDocter = () => {
  const { userToken } = useContext(MyAccountContext);
  const navigate = useNavigate();
  const { city, country, language } = useContext(AddressContext);
  const { DrInfoDisplay } = useContext(DocterInfoContext);
  const [selectedLanguageId, setSelectedLaguageID] = useState("");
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
  const [membership1, setMembership1] = useState("");
  const [mebership2, setMembership2] = useState("");
  const [dateofBirth, setDateofBirth] = useState("");
  const [experience, setExperience] = useState("");
  const [degree, setDeegre] = useState("");
  const [DegreeDate, setDegreeDate] = useState("");
  const [institute, setInstitute] = useState("");
  const [instituteAddress, setInstituteAddres] = useState("");
  const [currentAddress, setCurrentAddres] = useState("");
  const [errors, setErrors] = useState({});

  if (!userToken) {
    return <Navigate to="/admin/login" replace />;
  }
  const handleLanguageChange = (event) => {
    setSelectedLaguageID(event.target.value);
  };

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

    if (!degree) {
      newErrors.degree = "Degree is required";
    }

    if (!DegreeDate) {
      newErrors.DegreeDate = "Degree Date is required";
    }

    if (!institute) {
      newErrors.institute = "Institute is required";
    }

    if (!instituteAddress) {
      newErrors.instituteAddress = "Institute Address is required";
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

    if (!selectedLanguageId) {
      newErrors.selectedLanguageId = "Language is required";
    }

    if (!seletedGender) {
      newErrors.seletedGender = "Gender is required";
    }
    if (!experience) {
      newErrors.experience = "Gender is required";
    }
    if (!membership1) {
      newErrors.membership1 = "CPSO NUMBER* is required";
    }
    if (!mebership2) {
      newErrors.mebership2 = "MNIC NUMBER* is required";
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
    formData.append("language_id", selectedLanguageId);
    formData.append("membership_no_1", membership1);
    formData.append("membership_no_2", mebership2);
    formData.append("degree", degree);
    formData.append("degree_date", DegreeDate);
    formData.append("institute", institute);
    formData.append("institute_address", instituteAddress);
    formData.append("experience", experience);

    try {
      const response = await axios.post(
        "http://51.112.24.26:3000/admin/doctors/add",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Response from API:", response.data);
      alert("Record Added successfully!");
      navigate("/docter");
      DrInfoDisplay();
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
    formData.append("language_id", selectedLanguageId);
    formData.append("membership_no_1", membership1);
    formData.append("membership_no_2", mebership2);
    formData.append("degree", degree);
    formData.append("degree_date", DegreeDate);
    formData.append("institute", institute);
    formData.append("institute_address", instituteAddress);
    formData.append("experience", experience);
    try {
      const response = await axios.post(
        "http://51.112.24.26:3000/admin/doctors/add",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Response from API:", response.data);
      alert("Record added successfully!");
      DrInfoDisplay();
      // Reset form fields
      setFirstName("");
      setLastName("");
      setSelectedGender("");
      setEmail("");
      setContact("");
      setCurrentAddres("");
      setSelectedCountryID("");
      setSelectedCityID("");
      setPasswrod("");
      setCPasswrod("");
      setSelectedImg(null);
      setDateofBirth("");
      setSelectedLaguageID("");
      setMembership1("");
      setMembership2("");
      setDeegre("");
      setDegreeDate("");
      setInstitute("");
      setInstituteAddres("");
      setExperience("");
    } catch (error) {
      if (error.response && error.response.status === 500) {
        alert("Duplicate entry");
      } else {
        console.error("Error while posting data:", error);
      }
    }
  };
  const handleCancel = () => {
    navigate("/docter");
  };
  return (
    <main className="main-wrap">
      <section className="content-main">
        <div className="content-header">
          <div>
            <h4 className="mb-0 font-size-18">Add Docter</h4>
            <div className="btn_eidit">
              <br />

              <a href="docter" className="btn_eidit_tag">
                <i
                  className="fa-solid fa-arrow-left"
                  style={{ color: "white", marginRight: "9px" }}
                ></i>
                Back to Doctor List
              </a>
            </div>
          </div>
          <div>
            <a className="content-title card-title">Doctors/Add Docter</a>
          </div>
        </div>
        <div className="content-header mobile">
          <div>
            <h4 className="mb-0 font-size-18">Add New Docter</h4>
            <div className="btn_eidit">
              <br />

              <a href="/docter" className="btn_eidit_tag">
                <i
                  className="fa-solid fa-arrow-left"
                  style={{ color: "white", marginRight: "9px" }}
                ></i>
                Back to Docters List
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
                        <div className="col-md-12 mb-3">
                          <label className="form-label">
                            Degree Name <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className={`form-control ${
                              errors.degree ? "is-invalid" : ""
                            }`}
                            name="fees"
                            id="fees"
                            tabIndex="6"
                            value={degree}
                            placeholder="Enter Degree Name"
                            onChange={(e) => setDeegre(e.target.value)}
                          />
                          {errors.degree && (
                            <div className="invalid-feedback">
                              {errors.degree}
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
                        <div className="mb-3 col-md-12">
                          <label>
                            Laguage <span className="text-danger">*</span>
                          </label>
                          <select
                            className={`form-control ${
                              errors.selectedLanguageId ? "is-invalid" : ""
                            }`}
                            tabIndex="3"
                            name="gender"
                            value={selectedLanguageId}
                            onChange={handleLanguageChange}
                          >
                            <option selected="" disabled="">
                              -- Select Language --
                            </option>
                            {language?.map((language) => (
                              <option key={language?.id} value={language?.id}>
                                {language?.name}
                              </option>
                            ))}
                          </select>
                          {errors.selectedLanguageId && (
                            <div className="invalid-feedback">
                              {errors.selectedLanguageId}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="row">
                        <div className="mb-3 col-md-12">
                          <label>
                            Institute <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className={`form-control ${
                              errors.institute ? "is-invalid" : ""
                            }`}
                            name="fees"
                            id="fees"
                            tabIndex="6"
                            value={institute}
                            placeholder="Enter Institute Name"
                            onChange={(e) => setInstitute(e.target.value)}
                          />
                          {errors.institute && (
                            <div className="invalid-feedback">
                              {errors.institute}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="row">
                        <div className="mb-3 col-md-12">
                          <label>
                            Experience <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className={`form-control ${
                              errors.experience ? "is-invalid" : ""
                            }`}
                            name="experience"
                            id="experience"
                            tabIndex="6"
                            value={experience}
                            placeholder="Enter Experience "
                            onChange={(e) => setExperience(e.target.value)}
                          />
                          {errors.experience && (
                            <div className="invalid-feedback">
                              {errors.experience}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="row">
                        <div className="mb-3 col-md-12">
                          <label>
                            MNIC NUMBER
                            <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className={`form-control ${
                              errors.mebership2 ? "is-invalid" : ""
                            }`}
                            name="mebership1"
                            id="fees"
                            tabIndex="6"
                            value={mebership2}
                            placeholder="Enter Membership No 2"
                            onChange={(e) => setMembership2(e.target.value)}
                          />
                          {errors.mebership2 && (
                            <div className="invalid-feedback">
                              {errors.mebership2}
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
                        <div className="col-md-12 mb-3">
                          <label className="form-label">
                            Degree Date
                            <span className="text-danger">*</span>
                          </label>
                          <input
                            type="date"
                            className={`form-control ${
                              errors.DegreeDate ? "is-invalid" : ""
                            }`}
                            tabIndex="4"
                            name="date_of_birth"
                            id="patientDOB"
                            value={DegreeDate}
                            placeholder="Enter Date of  Degree Date"
                            onChange={(e) => setDegreeDate(e.target.value)}
                          />
                          {errors.DegreeDate && (
                            <div className="invalid-feedback">
                              {errors.DegreeDate}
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
                      <div className="row">
                        <div className="mb-3 col-md-12">
                          <label>
                            Institute Address
                            <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className={`form-control ${
                              errors.instituteAddress ? "is-invalid" : ""
                            }`}
                            name="fees"
                            id="fees"
                            tabIndex="6"
                            value={instituteAddress}
                            placeholder="Enter Institute Address"
                            onChange={(e) => setInstituteAddres(e.target.value)}
                          />
                          {errors.instituteAddress && (
                            <div className="invalid-feedback">
                              {errors.instituteAddress}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="row">
                        <div className="mb-3 col-md-12">
                          <label>
                            CPSO NUMBER
                            <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className={`form-control ${
                              errors.membership1 ? "is-invalid" : ""
                            }`}
                            name="mebership1"
                            id="membership1"
                            tabIndex="6"
                            value={membership1}
                            placeholder="Enter Membership_No"
                            onChange={(e) => setMembership1(e.target.value)}
                          />
                          {errors.membership1 && (
                            <div className="invalid-feedback">
                              {errors.membership1}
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
                    <div className="col-md-12  add_icons">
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
