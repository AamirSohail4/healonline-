import { useContext, useState } from "react";
import { AddressContext } from "../../context/AddressContext";
import * as XLSX from "xlsx";
import { Icon } from "@iconify/react";
import { Navigate, useNavigate } from "react-router-dom";
import { MyAccountContext } from "../../context/AccountContext";

export const PatientNotificationsList = () => {
  const { userToken } = useContext(MyAccountContext);
  const { city, deleteCity } = useContext(AddressContext);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const exportToExcel = () => {
    // Map the city data to an array of arrays (rows and columns)
    const data = city.map((item, index) => [index + 1, item.name]);

    // Add headers to the data
    const headers = ["SR", "City Name"];
    const worksheetData = [headers, ...data];

    // Create a worksheet
    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

    // Create a workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Cities");

    // Write the workbook to a file
    XLSX.writeFile(workbook, "Cities.xlsx");
  };
  const handleSearch = () => {
    console.log("That is a Search btn", query);
  };

  if (!userToken) {
    return <Navigate to="/admin/login" replace />;
  }
  return (
    <main className="main-wrap">
      <section className="content-main">
        <div className="content-header">
          <div>
            <h4 className="mb-0 font-size-18">Patient Notification List</h4>
          </div>
          <div>
            <a className="content-title card-title">
              Dashboard/Patient Notification List
            </a>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div></div>
            <div className="card">
              <div className="card-body">
                <a href="addCity">
                  {/* <button
                    type="button"
                    className="btn btn-primary waves-effect waves-light mb-4"
                  >
                    <i className="bx bx-plus font-size-16 align-middle me-2"></i>
                    + New Cites
                  </button> */}
                </a>
                <div
                  id="doctorList_wrapper"
                  className="dataTables_wrapper dt-bootstrap5 no-footer"
                >
                  <div className="dt-buttons">
                    <div className="btn_header">
                      <button
                        className="search_btn"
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
                          />
                          Excel
                        </span>
                      </button>
                    </div>
                    <div
                      id="doctorList_filter"
                      className="dataTables_filter d-flex justify-content-end"
                    >
                      <input
                        type="search"
                        className="form-control form-control-sm"
                        placeholder="Search"
                        aria-controls="doctorList"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                      <button className="search_btn" onClick={handleSearch}>
                        Go
                      </button>
                    </div>
                  </div>
                  <div
                    id="doctorList_processing"
                    className="dataTables_processing card"
                    role="status"
                    style={{ display: "none" }}
                  >
                    <div>
                      <div></div>
                      <div></div>
                      <div></div>
                      <div></div>
                    </div>
                  </div>
                  <div style={{ overflowX: "auto" }}>
                    <table
                      id="departmentList"
                      className="table table-bordered dt-responsive nowrap dataTable no-footer"
                      style={{
                        borderCollapse: "collapse",
                        borderSpacing: "0px",
                        width: "100%",
                      }}
                      aria-describedby="departmentList_info"
                    >
                      <thead className="table_heading">
                        <tr className="first_row">
                          <th
                            className="sorting_disabled"
                            rowSpan="1"
                            colSpan="1"
                            style={{ width: "150px", textAlign: "center" }}
                            aria-label="Sr. No"
                          >
                            <input
                              className="chekboxiner"
                              type="checkbox"
                              // checked={isChecked}
                              // onChange={handleCheckboxChange}
                            />
                          </th>
                          <th
                            className="sorting_disabled"
                            rowSpan="1"
                            colSpan="1"
                            style={{ width: "150px", textAlign: "center" }}
                            aria-label="Sr. No"
                          >
                            Sr. No
                          </th>
                          <th
                            className="sorting_disabled"
                            rowSpan="1"
                            colSpan="1"
                            style={{ width: "650px", textAlign: "center" }}
                            aria-label="City"
                          >
                            Message
                          </th>
                          <th
                            className="sorting_disabled"
                            rowSpan="1"
                            colSpan="1"
                            style={{ width: "50px", textAlign: "center" }}
                            aria-label="City"
                          >
                            Date
                          </th>

                          <th
                            className="sorting_disabled"
                            rowSpan="1"
                            colSpan="1"
                            style={{ width: "50px", textAlign: "center" }}
                            aria-label="Option"
                          >
                            Option
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        <tr>
                          <td style={{ width: "150px", textAlign: "center" }}>
                            <input
                              className="chekboxiner"
                              type="checkbox"
                              // checked={isChecked}
                              // onChange={handleCheckboxChange}
                            />
                          </td>
                          <td style={{ width: "150px", textAlign: "center" }}>
                            1
                          </td>

                          <td style={{ width: "150px", textAlign: "center" }}>
                            Notification Message
                          </td>
                          <td style={{ width: "150px", textAlign: "center" }}>
                            7/18/2024
                          </td>

                          <td style={{ width: "150px", textAlign: "center" }}>
                            <a>
                              <button
                                type="button"
                                className="btn-sm btn-rounded waves-effect dellete"
                                title="Delete City"
                                data-id="125"
                                id="delete-doctor"
                                // onClick={() => {
                                //   if (
                                //     confirm(
                                //       "Are you sure you want to delete this city?"
                                //     )
                                //   ) {
                                //     deleteCity(item?.id);
                                //   }
                                // }}
                              >
                                <i className="fa-solid fa-trash"></i>
                              </button>
                            </a>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div
                    className="dataTables_info"
                    id="doctorList_info"
                    role="status"
                    aria-live="polite"
                  >
                    Showing 1 to 10 of 20 entries
                  </div>
                  <div
                    className="dataTables_paginate paging_full_numbers"
                    id="doctorList_paginate"
                  >
                    <ul className="pagination justify-content-end">
                      <li
                        className="paginate_button page-item first disabled"
                        id="doctorList_first"
                      >
                        <a
                          aria-controls="doctorList"
                          aria-disabled="true"
                          role="link"
                          data-dt-idx="first"
                          tabIndex="-1"
                          className="page-link"
                        >
                          First
                        </a>
                      </li>
                      <li
                        className="paginate_button page-item previous disabled"
                        id="doctorList_previous"
                      >
                        <a
                          aria-controls="doctorList"
                          aria-disabled="true"
                          role="link"
                          data-dt-idx="previous"
                          tabIndex="-1"
                          className="page-link"
                        >
                          Previous
                        </a>
                      </li>
                      <li className="paginate_button page-item active">
                        <a
                          href="#"
                          aria-controls="doctorList"
                          role="link"
                          aria-current="page"
                          data-dt-idx="0"
                          tabIndex="0"
                          className="page-link"
                        >
                          1
                        </a>
                      </li>
                      <li className="paginate_button page-item">
                        <a
                          href="#"
                          aria-controls="doctorList"
                          role="link"
                          data-dt-idx="1"
                          tabIndex="0"
                          className="page-link"
                        >
                          2
                        </a>
                      </li>
                      <li
                        className="paginate_button page-item next"
                        id="doctorList_next"
                      >
                        <a
                          href="#"
                          aria-controls="doctorList"
                          role="link"
                          data-dt-idx="next"
                          tabIndex="0"
                          className="page-link"
                        >
                          Next
                        </a>
                      </li>
                      <li
                        className="paginate_button page-item last"
                        id="doctorList_last"
                      >
                        <a
                          href="#"
                          aria-controls="doctorList"
                          role="link"
                          data-dt-idx="last"
                          tabIndex="0"
                          className="page-link"
                        >
                          Last
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
