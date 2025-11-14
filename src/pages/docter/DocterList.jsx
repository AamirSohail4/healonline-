import * as XLSX from "xlsx";
import { Icon } from "@iconify/react";
import { useContext, useState } from "react";
import { DocterInfoContext } from "../../context/DocterInfoContext";
import productImg from "../../assets/imgs/brands/product.jpg";
import { Navigate, useNavigate } from "react-router-dom";
import { MyAccountContext } from "../../context/AccountContext";

export const DocterList = () => {
  const { userToken } = useContext(MyAccountContext);

  const navigate = useNavigate();
  const { docterData, deleteDocter } = useContext(DocterInfoContext);

  const exportToExcel = () => {
    // Prepare data for export
    const data = docterData.map((item, index) => ({
      "Sr. No": index + 1,
      "Doctor Name": `${item.first_name} ${item.last_name}`,
      Gender: item.gender_desc,
      Country: item.country,
      City: item.city,
      Address: item.address,
      Language: item.language,
      Image: item.image_path
        ? `http://51.112.24.26:3000/${item.image_path}`
        : "",
    }));

    // Create a new workbook
    const workbook = XLSX.utils.book_new();

    // Convert data to worksheet
    const worksheet = XLSX.utils.json_to_sheet(data);

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, "Doctor List");

    // Save workbook to file
    XLSX.writeFile(workbook, "doctors.xlsx");
  };
  const handleSearch = () => {
    console.log("That is a Search btn", query);
  };
  if (!userToken) {
    return <Navigate to="/admin/login" replace />;
  }
  return (
    <>
      <main className="main-wrap">
        <section className="content-main">
          <div className="content-header">
            <div className="headerbtn_section">
              <h2 className="content-title card-title">DOCTOR List</h2>
              <div className="btn_header">
                <button
                  className="excel_btn"
                  tabIndex="0"
                  aria-controls="doctorList"
                  type="button"
                  onClick={exportToExcel}
                >
                  <span className="">
                    <Icon
                      icon="ant-design:file-excel-outlined"
                      width="24"
                      height="24"
                      style={{ color: "white" }}
                      id="excelbtn"
                    />
                    Excel
                  </span>
                </button>
              </div>
            </div>
            <div>
              <a href="addNewDocter">
                <button
                  type="button"
                  className="btn btn-primary waves-effect waves-light mb-4"
                >
                  <i className="bx bx-plus font-size-16 align-middle me-2"></i>+
                  New Docter
                </button>
              </a>
            </div>
          </div>
          <div className="card mb-4">
            <header className="card-header">
              <div className="row gx-3">
                <div className="col-lg-2 col-md-3 col-6">
                  <select className="form-select">
                    <option>Status</option>
                    <option>Active</option>
                    <option>Disabled</option>
                    <option>Show all</option>
                  </select>
                </div>
                <div className="col-lg-5 col-md-3 col-6"></div>
                <div className="col-lg-4 col-md-6 me-auto">
                  <input
                    type="text"
                    placeholder="Search..."
                    className="form-control"
                  />
                </div>

                <div className="col-lg-1 col-md-6 me-auto">
                  <button className="search_btn">Go</button>
                </div>
              </div>
            </header>

            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            value=""
                          />
                        </div>
                      </th>
                      <th>Sr. No</th>
                      <th> DrName </th>
                      <th> Gender </th>
                      <th> Country </th>
                      <th> City </th>
                      <th> Address </th>
                      <th> Email </th>
                      <th> Language </th>
                      <th> Degree </th>

                      <th> Image </th>
                      <th className="text-end">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {docterData?.map((item, index) => (
                      <tr key={item || index}>
                        <td>
                          <div className="form-check">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              value=""
                            />
                          </div>
                        </td>
                        <td> {index + 1}</td>
                        <td>
                          {item?.first_name}
                          {item?.last_name}
                        </td>
                        <td>{item?.gender_desc}</td>
                        <td>{item?.country}</td>
                        <td>{item?.city}</td>
                        <td>{item?.address}</td>
                        <td>{item?.email}</td>
                        <td>{item?.language}</td>
                        <td>{item?.degree}</td>

                        <td
                          style={{
                            textAlign: "center",
                            height: "50px",
                            width: "50px",
                          }}
                        >
                          {item.image_path ? (
                            <>
                              <img
                                className="img-thumbnail custom_thumnail"
                                src={`http://51.112.24.26:3000/${item.image_path}`}
                                alt=""
                              />
                            </>
                          ) : (
                            <img
                              className="img-thumbnail custom_thumnail"
                              src={productImg}
                              alt=""
                            />
                          )}
                        </td>

                        <td className="text-end action_btn">
                          <button
                            type="button"
                            className="btn-sm btn-rounded waves-effect dellete"
                            title="View Profile"
                            onClick={() =>
                              navigate(`/docterProfile/${item?.id}`)
                            }
                          >
                            <i className="fa-solid fa-eye"></i>
                          </button>

                          <button
                            type="button"
                            className="btn-sm btn-rounded waves-effect dellete"
                            title="Update Profile"
                            onClick={() =>
                              navigate(`/updateDocter/${item?.id}`)
                            }
                          >
                            <i className="fa-solid fa-pencil"></i>
                          </button>

                          <button
                            type="button"
                            className="btn-sm btn-rounded waves-effect dellete"
                            title="Deactivate Profile"
                            data-id="126"
                            id="delete-doctor"
                            onClick={() => {
                              if (
                                confirm(
                                  "Are you sure you want to delete this Docter?"
                                )
                              ) {
                                deleteDocter(item?.id);
                              }
                            }}
                          >
                            <i className="fa-solid fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="pagination-area mt-30 mb-50">
            <nav aria-label="Page navigation example">
              <ul className="pagination justify-content-start">
                <li className="page-item active">
                  <a className="page-link" href="#">
                    01
                  </a>
                </li>
                <li className="page-item">
                  <a className="page-link" href="#">
                    02
                  </a>
                </li>
                <li className="page-item">
                  <a className="page-link" href="#">
                    03
                  </a>
                </li>
                <li className="page-item">
                  <a className="page-link dot" href="#">
                    ...
                  </a>
                </li>
                <li className="page-item">
                  <a className="page-link" href="#">
                    16
                  </a>
                </li>
                <li className="page-item">
                  <a className="page-link" href="#">
                    <i className="material-icons md-chevron_right"></i>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </section>
      </main>
      ;
    </>
  );
};
