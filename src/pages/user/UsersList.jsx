export const UsersList = () => {
  return (
    <main className="main-wrap">
      <section className="content-main">
        <div className="content-header">
          <div>
            <h4 className="mb-0 font-size-18">User List</h4>
          </div>
          <div>
            <a className="content-title card-title">Dashboard/User</a>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <div></div>
            <div className="card">
              <div className="card-body">
                <a href="addPatient.html"> </a>
                <div
                  id="doctorList_wrapper"
                  className="dataTables_wrapper dt-bootstrap5 no-footer"
                >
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
                  <table
                    id="patientList"
                    className="table table-bordered dt-responsive nowrap display dataTable no-footer"
                    style={{
                      borderCollapse: "collapse",
                      borderSpacing: "0px",
                      width: "100%",
                    }}
                    aria-describedby="patientList_info"
                  >
                    <thead>
                      <tr>
                        <th
                          className="sorting_disabled sorting_asc"
                          rowSpan="1"
                          colSpan="1"
                          style={{ width: "50px" }}
                          aria-label="Sr. No"
                        >
                          Sr. No
                        </th>
                        <th
                          className="sorting_disabled"
                          rowSpan="1"
                          colSpan="1"
                          style={{ width: "150px" }}
                          aria-label="Name"
                        >
                          UserName
                        </th>
                        <th
                          className="sorting_disabled"
                          rowSpan="1"
                          colSpan="1"
                          style={{ width: "150px" }}
                          aria-label="Name"
                        >
                          Full Name
                        </th>

                        <th
                          className="sorting"
                          tabIndex="0"
                          aria-controls="patientList"
                          rowSpan="1"
                          colSpan="1"
                          style={{ width: "130px" }}
                          aria-label="Email: activate to sort column ascending"
                        >
                          Email
                        </th>
                        <th
                          className="sorting"
                          tabIndex="0"
                          aria-controls="patientList"
                          rowSpan="1"
                          colSpan="1"
                          style={{ width: "100px" }}
                          aria-label="Email: activate to sort column ascending"
                        >
                          Gender
                        </th>

                        <th
                          className="sorting"
                          tabIndex="0"
                          aria-controls="patientList"
                          rowSpan="1"
                          colSpan="1"
                          style={{ width: "380px" }}
                          aria-label="Email: activate to sort column ascending"
                        >
                          Address
                        </th>
                        <th
                          className="sorting"
                          tabIndex="0"
                          aria-controls="patientList"
                          rowSpan="1"
                          colSpan="1"
                          style={{ width: "104px" }}
                          aria-label="Email: activate to sort column ascending"
                        >
                          Profile Image
                        </th>
                        <th
                          className="sorting"
                          tabIndex="0"
                          aria-controls="patientList"
                          rowSpan="1"
                          colSpan="1"
                          style={{
                            width: "104px",
                            textAlign: "center",
                            verticalAlign: "middle",
                          }}
                          aria-label="Email: activate to sort column ascending"
                        >
                          Role
                        </th>

                        <th
                          className="sorting_disabled"
                          rowSpan="1"
                          colSpan="1"
                          style={{ width: "190px" }}
                          aria-label="Option"
                        >
                          Option
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="odd">
                        <td className="sorting_1">1</td>
                        <td>aamir133</td>
                        <td>aamir sohail</td>
                        <td>aaamir@gmail.com</td>
                        <td>Male</td>
                        <td>Nisat abc road, Gulbarg Lahore Punjab</td>
                        <td>
                          <img
                            src="https://via.placeholder.com/150"
                            alt="Dummy Image"
                          />
                        </td>

                        <td>System User / Admin</td>

                        <td>
                          <a href="updateUser">
                            <button
                              type="button"
                              className="btn-sm btn-rounded waves-effect dellete"
                              title="Update Profile"
                            >
                              <i className="fa-solid fa-pencil"></i>
                            </button>
                          </a>
                          <a href=" javascript:void(0) ">
                            <button
                              type="button"
                              className="btn-sm btn-rounded waves-effect dellete"
                              title="Deactivate Profile"
                              data-id="125"
                              id="delete-doctor"
                            >
                              <i className="fa-solid fa-trash"></i>
                            </button>
                          </a>
                        </td>
                      </tr>
                      <tr className="odd">
                        <td className="sorting_1">1</td>
                        <td>madred244</td>
                        <td>Madred</td>
                        <td>a2b33b@gmail.com</td>
                        <td>Male</td>
                        <td>Indial AmratSar</td>
                        <td>
                          <img
                            src="https://via.placeholder.com/150"
                            alt="Dummy Image"
                          />
                        </td>

                        <td>Doctor</td>

                        <td>
                          <a href="updateUser">
                            <button
                              type="button"
                              className="btn-sm btn-rounded waves-effect dellete"
                              title="Update Profile"
                            >
                              <i className="fa-solid fa-pencil"></i>
                            </button>
                          </a>
                          <a href=" javascript:void(0) ">
                            <button
                              type="button"
                              className="btn-sm btn-rounded waves-effect dellete"
                              title="Deactivate Profile"
                              data-id="125"
                              id="delete-doctor"
                            >
                              <i className="fa-solid fa-trash"></i>
                            </button>
                          </a>
                        </td>
                      </tr>
                      <tr className="odd">
                        <td className="sorting_1">1</td>
                        <td>madred244</td>
                        <td>Madred</td>
                        <td>a2b33b@gmail.com</td>
                        <td>Male</td>
                        <td>Indial AmratSar</td>
                        <td>
                          <img
                            src="https://via.placeholder.com/150"
                            alt="Dummy Image"
                          />
                        </td>

                        <td>Patient</td>

                        <td>
                          <a href="updateUser">
                            <button
                              type="button"
                              className="btn-sm btn-rounded waves-effect dellete"
                              title="Update Profile"
                            >
                              <i className="fa-solid fa-pencil"></i>
                            </button>
                          </a>
                          <a href=" javascript:void(0) ">
                            <button
                              type="button"
                              className="btn-sm btn-rounded waves-effect dellete"
                              title="Deactivate Profile"
                              data-id="125"
                              id="delete-doctor"
                            >
                              <i className="fa-solid fa-trash"></i>
                            </button>
                          </a>
                        </td>
                      </tr>
                    </tbody>
                  </table>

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

      <footer className="main-footer font-xs">
        <div className="row pb-30 pt-15">
          <div className="col-sm-6">
            <script>document.write(new Date().getFullYear());</script>2024 ©
            Nest - HTML Ecommerce Template .
          </div>
          <div className="col-sm-6">
            <div className="text-sm-end">All rights reserved</div>
          </div>
        </div>
      </footer>
    </main>
  );
};
