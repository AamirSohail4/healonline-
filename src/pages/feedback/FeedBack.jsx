import { useContext, useState } from "react";
import { AddressContext } from "../../context/AddressContext";
import * as XLSX from "xlsx";
import { Icon } from "@iconify/react";
import { Navigate, useNavigate } from "react-router-dom";
import { MyAccountContext } from "../../context/AccountContext";

export const FeedBack = () => {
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
            <h4 className="mb-0 font-size-18">General Feedback / Complaints</h4>
          </div>
          <div>
            <a className="content-title card-title">
              Dashboard/General Feedback / Complaints
            </a>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div></div>
            <div className="card">
              <div className="card-body">
                <a href="addCity"></a>
                <div
                  id="doctorList_wrapper"
                  className="dataTables_wrapper dt-bootstrap5 no-footer"
                >
                  <div className="dt-buttons">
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
                    <hr />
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
                  <hr />
                  <div style={{ overflowX: "auto" }}>
                    <div className="card-body">
                      <div className="doctor-rating">
                        <h3> John Doe</h3>
                        <div className="rating">
                          <div className="stars">
                            <span>★</span>
                            <span>★</span>
                            <span>★</span>
                            <span>★</span>
                            <span>☆</span>
                          </div>
                          <span>(4.0)</span>
                        </div>
                        <div className="comments">
                          <div className="comment">
                            <p>
                              <strong>Jane Smith:</strong> Excellent App! . So
                              User Friendly
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <hr />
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
