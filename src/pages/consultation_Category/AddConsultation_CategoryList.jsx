import { useContext, useRef, useState } from "react";
import axios from "axios";
import { Navigate, useNavigate } from "react-router-dom";
import { AddressContext } from "../../context/AddressContext";
import { MyAccountContext } from "../../context/AccountContext";

export const AddConsultation_CategoryList = () => {
  const { userToken } = useContext(MyAccountContext);
  const { ConsultationCategoryDisplay } = useContext(AddressContext);

  const [categoryName, setCategoryName] = useState("");
  const [isActive, setIsActive] = useState(false);
  const [selectedImg, setSelectedImg] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const validateForm = () => {
    const newErrors = {};

    const nameRegex = /^[A-Za-z.\s]+$/; // Regex to allow letters, dots, and spaces

    if (!categoryName) {
      newErrors.categoryName = "City Name Name is required";
    } else if (!nameRegex.test(categoryName)) {
      newErrors.categoryName =
        "category Name  can only contain letters, dots, and spaces";
    }
    if (!selectedImg) {
      newErrors.selectedImg = "Image is required";
    }
    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };
  if (!userToken) {
    return <Navigate to="/admin/login" replace />;
  }
  const handleImageChange = (event) => {
    const selectedFile = event.target.files[0];
    setSelectedImg(selectedFile);
    setImagePreviewUrl(URL.createObjectURL(selectedFile));
  };

  const handleCitySubmit = async (event) => {
    event.preventDefault();
    if (!validateForm()) {
      return;
    }

    const formData = new FormData();
    formData.append("name", categoryName);
    formData.append("img", selectedImg);

    try {
      const response = await axios.post(
        "http://51.112.24.26:3000/setup/consultation_category/add",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Response from API:", response.data);
      alert("Record added successfully!");
      navigate("/ConsultationCategoryList");
      ConsultationCategoryDisplay();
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
    formData.append("name", categoryName);
    formData.append("img", selectedImg);

    try {
      const response = await axios.post(
        "http://51.112.24.26:3000/setup/consultation_category/add",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Response from API:", response.data);
      alert("Record added successfully!");
      ConsultationCategoryDisplay();
      setCategoryName("");
      setSelectedImg(null);
      // Clear the file input element
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      if (error.response && error.response.status === 500) {
        alert("Duplicate entry");
      } else {
        console.error("Error while posting data:", error);
      }
    }
  };
  const handleCancel = () => {
    navigate("/ConsultationCategoryList");
  };

  return (
    <main className="main-wrap">
      <section className="content-main">
        <div className="content-header">
          <div>
            <h4 className="mb-0 font-size-18">Add New Consultation Category</h4>
            <div className="btn_eidit">
              <br />

              <a href="/ConsultationCategoryList" className="btn_eidit_tag">
                <i
                  className="fa-solid fa-arrow-left"
                  style={{ color: "white", marginRight: "9px" }}
                ></i>
                Back to Consultation Category List
              </a>
            </div>
          </div>
          <div>
            <a className="content-title card-title">
              Dashboard/add Consultation Category
            </a>
          </div>
        </div>
        <div className="content-header mobile">
          <div>
            <h4 className="mb-0 font-size-18">Add New Consultation Category</h4>
            <div className="btn_eidit">
              <br />

              <a href="/ConsultationCategoryList" className="btn_eidit_tag">
                <i
                  className="fa-solid fa-arrow-left"
                  style={{ color: "white", marginRight: "9px" }}
                ></i>
                Back to Consultation Category List
              </a>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <div className="card">
              <div className="card-body">
                <blockquote>
                  Basic Information of Consultation Category
                </blockquote>
                <form encType="multipart/form-data">
                  <input type="hidden" name="_token" value="" />

                  <div className="row">
                    <div className="col-md-6">
                      <div className="row">
                        <div className="col-md-12 mb-3">
                          <label
                            htmlFor="department-name"
                            className="form-label"
                          >
                            Category Name <span className="text-danger">*</span>
                          </label>
                          <input
                            type="text"
                            className={`form-control ${
                              errors.categoryName ? "is-invalid" : ""
                            }`}
                            tabIndex="1"
                            name="categoryName"
                            value={categoryName}
                            onChange={(event) =>
                              setCategoryName(event.target.value)
                            }
                            placeholder="Enter Consultation Category Name"
                          />
                          {errors.categoryName && (
                            <div className="invalid-feedback">
                              {errors.categoryName}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        Category Image <span className="text-danger">*</span>
                      </label>
                      <br></br>
                      <input
                        type="file"
                        ref={fileInputRef}
                        className={`form-control ${
                          errors.selectedImg ? "is-invalid" : ""
                        }`}
                        tabIndex="1"
                        onChange={handleImageChange}
                      />
                      {errors.selectedImg && (
                        <div className="invalid-feedback">
                          {errors.selectedImg}
                        </div>
                      )}
                      {imagePreviewUrl && (
                        <div className="mt-3 custom_img">
                          <img src={imagePreviewUrl} alt="" />
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="checkbox-form">
                    <input
                      className="chekboxiner"
                      type="checkbox"
                      checked={isActive}
                      onChange={(event) => setIsActive(event.target.checked)}
                    />
                    <label className="check_label">isActive?</label>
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
