import { Icon } from "@iconify/react";
import { useContext, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { AddressContext } from "../../context/AddressContext";
import { MyAccountContext } from "../../context/AccountContext";
import * as XLSX from "xlsx";

import ActiveButton from "../../component/ActiveButton";

export const ListOFTimeSlote = () => {
  const { userToken } = useContext(MyAccountContext);
  const { timeSlot, deleteTimeSlot } = useContext(AddressContext);
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const handleSearch = () => {
    console.log("That is a paymentMode ", timeSlot);
  };
  const exportToExcel = () => {
    // Map the city data to an array of arrays (rows and columns)
    const data = timeSlot.map((item, index) => [index + 1, item.name]);

    // Add headers to the data
    const headers = ["SR", " Time Slot"];
    const worksheetData = [headers, ...data];

    // Create a worksheet
    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

    // Create a workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "TimeSlot");

    // Write the workbook to a file
    XLSX.writeFile(workbook, "TimeSlot.xlsx");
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
              <h2 className="content-title card-title">Time Slot List</h2>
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
              <a href="addTimeSlot">
                <button
                  type="button"
                  className="btn btn-primary waves-effect waves-light mb-4"
                >
                  <i className="bx bx-plus font-size-16 align-middle me-2"></i>+
                  Time Slot List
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
                      <th> Time</th>

                      <th> Status</th>
                      <th className="text-end">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {timeSlot?.map((item, index) => (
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
                          <ActiveButton />
                        </td>

                        <td className="text-end action_btn">
                          <a>
                            <button
                              type="button"
                              className="btn-sm btn-rounded waves-effect dellete"
                              title="Update city"
                              onClick={() =>
                                navigate(`/updateTimeSlot/${item?.id}`)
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
                                    "Are you sure you want to delete this Time Slote?"
                                  )
                                ) {
                                  deleteTimeSlot(item?.id);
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
