import * as XLSX from "xlsx";
import { Icon } from "@iconify/react";
import { useContext, useState } from "react";
import { DocterInfoContext } from "../../context/DocterInfoContext";
import productImg from "../../assets/imgs/brands/product.jpg";
import { Navigate, useNavigate } from "react-router-dom";
import { MyAccountContext } from "../../context/AccountContext";
import ActiveButton from "../../component/ActiveButton";

export const AppointmentsList = () => {
  const { userToken } = useContext(MyAccountContext);

  const navigate = useNavigate();
  const { allAppointments } = useContext(DocterInfoContext);
  const [query, setQuery] = useState("");
  const exportToExcel = () => {
    // Prepare data for export
    const data = allAppointments.map((item, index) => ({
      "Sr. No": index + 1,
      "Doctor Name": item.doctor,
      "Patient Name": item.patient,
      "Appointment Type": item.appointment_type,
      consultation_category: item.consultation_category,
      Fee: item.amount,
      Time: item.time_slot,
    }));

    // Create a new workbook
    const workbook = XLSX.utils.book_new();

    // Convert data to worksheet
    const worksheet = XLSX.utils.json_to_sheet(data);

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(workbook, worksheet, "Appointment List");

    // Save workbook to file
    XLSX.writeFile(workbook, "AppointmentList.xlsx");
  };

  if (!userToken) {
    return <Navigate to="/admin/login" replace />;
  }
  console.log("That is my Appointment List ", allAppointments);
  return (
    <>
      <main className="main-wrap">
        <section className="content-main">
          <div className="content-header">
            <div className="headerbtn_section">
              <h2 className="content-title card-title">Appointments List</h2>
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
                      <th> Dr Name</th>
                      <th> Patient</th>
                      <th> Appointment_type</th>
                      <th> consultation_category</th>
                      <th> Fee</th>
                      <th> Time Slot</th>
                      <th> Status</th>
                      <th className="text-end">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allAppointments?.map((item, index) => (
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
                        <td className="sorting_1">{index + 1}</td>
                        <td>{item?.doctor}</td>
                        <td>{item?.patient}</td>
                        <td>{item?.appointment_type}</td>
                        <td>{item?.consultation_category}</td>
                        <td>{item?.amount}</td>
                        <td>{item?.time_slot}</td>
                        <td>{item?.status}</td>

                        {/* <td>
                          <ActiveButton />
                        </td> */}

                        <td className="text-end">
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
                                    "Are you sure you want to delete this city?"
                                  )
                                ) {
                                  // deleteCountry(item?.id);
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
