import { useContext } from "react";
import { MyAccountContext } from "../../context/AccountContext";
import { Navigate } from "react-router-dom";
export const UserSingUp = () => {
  const { userToken } = useContext(MyAccountContext);
  if (userToken) {
    return <Navigate to="/" replace />;
  }
  return (
    <div className="login-container">
      <main className="main-wrap">
        <section className="content-main">
          <div className="content-header">
            <div>
              <h4 className="mb-0 font-size-18"></h4>
            </div>
            <div>
              <a className="content-title card-title">Dashboard/Sing Up</a>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-4">
              <div className="card">
                <div className="card-body">
                  <form>
                    <input type="hidden" name="_token" value="" />
                    <div className="row">
                      <div className="mb-3 col-md-12"></div>
                    </div>
                    <div className="row">
                      <div className="col-md-12">
                        <div className="row">
                          <div className="col-md-12 ">
                            <h3 className="heading_text"> Sign Up</h3>
                          </div>
                          <div className="col-md-12 mb-3">
                            <label
                              htmlFor="department-name"
                              className="form-label"
                            >
                              Phone Number{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              tabIndex="1"
                              name="city"
                              value=""
                              // onChange={(event) =>
                              //   setCityName(event.target.value)
                              // }
                              placeholder="Enter User Name"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-12">
                        <div className="row">
                          <div className="col-md-12 mb-3">
                            <label
                              htmlFor="department-name"
                              className="form-label"
                            >
                              Password <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              tabIndex="1"
                              name="city"
                              value=""
                              // onChange={(event) =>
                              //   setCityName(event.target.value)
                              // }
                              placeholder="Enter Your Password"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-12">
                        <div className="row">
                          <div className="col-md-12 mb-3">
                            <label>
                              Select User Role{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <select
                              className="form-control"
                              tabIndex="3"
                              name="gender"
                              // value={seletedGender}
                              // onChange={handleGenderChange}
                            >
                              <option selected="" disabled="">
                                -- Select Role --
                              </option>
                              <option value="M">Patient</option>
                              <option value="F">Docter</option>
                              <option value="O">Admin</option>
                            </select>
                            {/* {errors.seletedGender && (
                        <div className="invalid-feedback">
                          {errors.seletedGender}
                        </div>
                      )} */}
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-12">
                        <button
                          type="submit"
                          className="btn btn-primary mr-custom"
                          // onClick={handleCitySubmit}
                        >
                          Sing Up
                        </button>
                      </div>
                    </div>
                  </form>
                  {/* <p className="text-center mb-4">
                    Don&#39;t have account?
                    <a href="page-account-register.html">Sign up</a>
                  </p> */}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
