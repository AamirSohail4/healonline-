import { useContext, useState } from "react";
import { AddressContext } from "../../context/AddressContext";
import * as XLSX from "xlsx";
import { Icon } from "@iconify/react";
import { Navigate, useNavigate } from "react-router-dom";
import productImg from "../../assets/imgs/brands/product.jpg";
import { MyAccountContext } from "../../context/AccountContext";
import ActiveButton from "../../component/ActiveButton";

export const Consultation_CategoryList = () => {
  const { userToken } = useContext(MyAccountContext);
  const { consulationCategory, deleteConsultationCategory } =
    useContext(AddressContext);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  if (!userToken) {
    return <Navigate to="/admin/login" replace />;
  }
  const exportToExcel = () => {
    // Map the consulationCategory data to an array of arrays (rows and columns)
    const data = consulationCategory.map((item, index) => [
      index + 1,
      item.name,
      item.image_path ? `http://51.112.24.26:3000/${item.image_path}` : "",
    ]);

    // Add headers to the data
    const headers = ["SR", "consulationCategory Name", "Category_Image"];
    const worksheetData = [headers, ...data];

    // Create a worksheet
    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

    // Create a workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "consulationCategory");

    // Write the workbook to a file
    XLSX.writeFile(workbook, "consulationCategory.xlsx");
  };

  console.log("IN Category Page List consulationCategory", consulationCategory);
  return (
    <>
      <main className="main-wrap">
        <section className="content-main">
          <div className="content-header">
            <div className="headerbtn_section">
              <h2 className="content-title card-title">
                Consultation_CategoryList List
              </h2>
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
              <a href="addLanguage">
                <button
                  type="button"
                  className="btn btn-primary waves-effect waves-light mb-4"
                >
                  <i className="bx bx-plus font-size-16 align-middle me-2"></i>+
                  New Consultation Category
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
                      <th> Consultation Category</th>
                      <th> Category Image</th>
                      <th> Status</th>
                      <th className="text-end">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {consulationCategory?.map((item, index) => (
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
                        <td> {item?.name}</td>
                        <td>
                          {item.image_path ? (
                            <>
                              <img
                                className="img-thumbnail custom_thumnail"
                                src={`http://51.112.24.26:3000/${item.image_path}`} // Correct                                      interpolation
                                alt=""
                                style={{ height: "50px", width: "50px" }}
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
                        <td>
                          <ActiveButton />
                        </td>

                        <td className="text-end action_btn">
                          <a>
                            <button
                              type="button"
                              className="btn-sm btn-rounded waves-effect dellete"
                              title="Update city"
                              onClick={() =>
                                navigate(
                                  `/UpdateConsultationCategory/${item?.id}`
                                )
                              }
                            >
                              <i className="fa-solid fa-pencil"></i>
                            </button>
                          </a>
                          <a>
                            <button
                              type="button"
                              className="btn-sm btn-rounded waves-effect dellete"
                              title="Delete City"
                              data-id="125"
                              id="delete-doctor"
                              onClick={() => {
                                if (
                                  confirm(
                                    "Are you sure you want to delete this CategoryList List?"
                                  )
                                ) {
                                  deleteConsultationCategory(item?.id);
                                }
                              }}
                            >
                              <i className="fa-solid fa-trash"></i>
                            </button>
                          </a>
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
