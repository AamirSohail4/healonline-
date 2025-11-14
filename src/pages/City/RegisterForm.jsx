jsx;
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ReCAPTCHA from "react-google-recaptcha";
import axios from "axios";
import { FaUser, FaPhoneAlt, FaHome, FaLock } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import "./RegisterForm.css";

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
    city: "",
    address: "",
    password: "",
  });
  const [cities, setCities] = useState([]);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      axios.get("http://localhost:3000/cities").then((response) => {
        setCities(response.data);
      });
    } catch (error) {
      console.error("Error fetching cities:", error);
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCaptchaChange = (value) => {
    setCaptchaVerified(!!value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (captchaVerified) {
      try {
        const response = await axios.post(
          "http://localhost:3000/register",
          formData
        );
        alert("You have registered successfully");
        navigate("/login", {
          state: { message: "You have signed in successfully" },
        });
      } catch (error) {
        console.error("Error registering user:", error);
        alert("Registration failed. Please try again.");
      }
    } else {
      alert("Please verify the captcha");
    }
  };

  return (
    <div className="wrapper">
      <form onSubmit={handleSubmit}>
        <h1>Register</h1>
        <div className="input-box">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            required
          />
          <FaUser className="icon" />
        </div>
        <div className="input-box">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <MdEmail className="icon" />
        </div>
        <div className="input-box">
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <FaPhoneAlt className="icon" />
        </div>
        <div className="input-box">
          <select
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
          >
            <option value="" disabled>
              Select City
            </option>
            {cities.map((city) => (
              <option key={city._id} value={city.name}>
                {city.name}
              </option>
            ))}
          </select>
        </div>
        <div className="input-box">
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            required
          />
          <FaHome className="icon" />
        </div>
        <div className="input-box">
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <FaLock className="icon" />
        </div>
        <div className="captcha-box">
          <ReCAPTCHA
            sitekey="6Ld4iRkqAAAAAEj_hQ8grMjxBJ517F7UbeAuuoQB"
            onChange={handleCaptchaChange}
          />
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default RegisterForm;
