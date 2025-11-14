import { useContext, useEffect, useState } from "react";
import { AddressContext } from "../../context/AddressContext";
import axios from "axios";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { MyAccountContext } from "../../context/AccountContext";

export const UpdateConsultation_CategoryList = () => {
  const { ConsultationCategoryDisplay } = useContext(AddressContext);
  const { userToken } = useContext(MyAccountContext);
  const [selectedImg, setSelectedImg] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState(null); // For the fetched image
  const [newImagePreviewUrl, setNewImagePreviewUrl] = useState(null); // For the new image preview
  const [categoryName, setCategoryName] = useState("");
  const [existingImagePath, setExistingImagePath] = useState(""); // Store the existing image path
  const navigate = useNavigate();
  const [isActive, setIsActive] = useState(false); // Assuming isActive is a checkbox state

  const handleImageChange = (event) => {
    const selectedFile = event.target.files[0];
    setSelectedImg(selectedFile);
    setNewImagePreviewUrl(URL.createObjectURL(selectedFile));
  };

  const { id } = useParams();

  useEffect(() => {
    async function fetchCityDetails() {
      try {
        const response = await axios.get(
          `http://51.112.24.26:3000/setup/consultation_category/get/id/${id}`
        );
        if (response.status === 200) {
          const cityData = response?.data;
          console.log("That is a Response of Category", cityData);
          setCategoryName(cityData?.data[0]?.name);
          setExistingImagePath(cityData?.data[0]?.image_path); // Store the existing image path
          setImagePreviewUrl(cityData?.data[0]?.image_path); // Assuming the path is a URL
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

  const handleCitySubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData();
    formData.append("name", categoryName);
    if (selectedImg) {
      formData.append("img", selectedImg);
    } else {
      formData.append("img", existingImagePath); // Send the path as a separate field
    }

    try {
      const response = await axios.patch(
        `http://51.112.24.26:3000/setup/consultation_category/edit/${id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Response from API:", response.data);
      alert("Record updated successfully!");
      ConsultationCategoryDisplay();
      navigate("/ConsultationCategoryList");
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
            <h4 className="mb-0 font-size-18">Edit Consultation Category</h4>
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
              Dashboard/Edit Consultation Category
            </a>
          </div>
        </div>
        <div className="content-header mobile">
          <div>
            <h4 className="mb-0 font-size-18">Edit Consultation Category</h4>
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
                <form encType="multipart/form-data" onSubmit={handleCitySubmit}>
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
                            className="form-control"
                            tabIndex="1"
                            name="city"
                            value={categoryName}
                            onChange={(event) =>
                              setCategoryName(event.target.value)
                            }
                            placeholder="Enter Consultation Category Name"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">
                        Category Image <span className="text-danger">*</span>
                      </label>
                      <br />
                      <input
                        type="file"
                        className="form-control"
                        tabIndex="1"
                        onChange={handleImageChange}
                      />
                      {imagePreviewUrl && !newImagePreviewUrl && (
                        <div className="mt-3 custom_img">
                          <img
                            src={`http://51.112.24.26:3000/${imagePreviewUrl}`}
                            alt="Current"
                            className="img-thumbnail"
                          />
                        </div>
                      )}
                      {newImagePreviewUrl && (
                        <div className="mt-3 custom_img">
                          <img
                            src={newImagePreviewUrl}
                            alt="Preview"
                            className="img-thumbnail"
                          />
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
