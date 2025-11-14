import axios from "axios";
import { useContext, useEffect, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { MyAccountContext } from "../../context/AccountContext";
import img1 from "../../assets/imgs/logo/logo.png";

export const UsersLogin = () => {
  const { userToken } = useContext(MyAccountContext);
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const userNameRef = useRef(null);

  useEffect(() => {
    if (userNameRef.current) {
      userNameRef.current.focus();
    }
  }, []);

  const handleLogin = async (event) => {
    event.preventDefault();
    const data = {
      user_name: userName,
      password: password,
      role_id: 3,
    };
    try {
      const response = await axios.post(
        "http://51.112.24.26:3000/auth/login",
        data
      );
      const responseData = response.data;
      console.log("The Login Response ====>", responseData);
      if (responseData.status === "0") {
        alert("Wrong password OR User Name");
        console.error("API Error:", response.status, response.statusText);
        console.error("Error Details:", responseData);
      } else {
        const message = responseData?.message;
        const success = responseData?.success;
        console.log("The Response of Success Tokent", success);
        localStorage.setItem("userToken", message);
        localStorage.setItem("userStatuse", success);
        if (success && message) {
          window.location.href = "/";
          navigate("/");
        } else {
          navigate("/admin/login");
        }
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Login error. Please try again.");
    }
  };

  if (userToken) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="main-section_login d-flex justify-content-center align-items-center vh-100">
      <div className="row justify-content-center">
        <div className="col-lg-8 col-md-6 col-sm-8">
          <div className="card">
            <div className="card-body">
              <h4 className="text-center mb-4">Welcome to HealOnline</h4>
              <img
                src={img1}
                alt=""
                style={{
                  height: "54%",
                  width: "32%",
                  display: "flex",
                  position: "relative",
                  left: "126px",
                }}
              />

              <form>
                <input type="hidden" name="_token" value="" />
                <div className="row">
                  <div className="col-md-12 mb-3">
                    <label htmlFor="username" className="form-label">
                      User Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="username"
                      name="username"
                      ref={userNameRef}
                      value={userName}
                      onChange={(event) => setUserName(event.target.value)}
                      placeholder="Enter User Name"
                    />
                  </div>
                  <div className="col-md-12 mb-3">
                    <label htmlFor="password" className="form-label">
                      Password <span className="text-danger">*</span>
                    </label>
                    <input
                      type="password"
                      className="form-control"
                      id="password"
                      name="password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="Enter Your Password"
                    />
                  </div>
                  <div className="col-md-12 text-center mb-3">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      onClick={handleLogin}
                    >
                      Login
                    </button>
                  </div>
                </div>
              </form>
              <p className="text-center mt-4">
                Copyright © 2024 | HealOnline | All Rights Reserved
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
