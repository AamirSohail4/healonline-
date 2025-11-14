// import { useContext, useState, useEffect } from "react";
// import { useLocation, Link } from "react-router-dom";
// import logo from "../assets/imgs/logo/logo.png";
// import { MyAccountContext } from "../context/AccountContext";
// import { Icon } from "@iconify/react";

// export const Sidebar = ({ isVisible, toggleSidebar }) => {
//   const { userToken } = useContext(MyAccountContext);
//   const location = useLocation();

//   const [showSubmenu, setShowSubmenu] = useState([
//     false, // Dashboard
//     false, // Doctors
//     false, // Patient
//     false, // Department
//     false, // Setup Screens
//     false, // Appointment List
//     false, // Dr Reviews
//     false, // App Reviews
//     false, // Account
//   ]);

//   const [showSubChild, setShowSubChild] = useState([
//     false, // Reports Submenu
//   ]);

//   const [activeLink, setActiveLink] = useState("");

//   useEffect(() => {
//     setActiveLink(location.pathname);
//   }, [location]);

//   const handleDropdown = (index) => {
//     // Toggle the specific index in the showSubmenu array
//     const updatedShowSubmenu = [...showSubmenu];
//     updatedShowSubmenu[index] = !updatedShowSubmenu[index];
//     setShowSubmenu(updatedShowSubmenu);
//   };

//   const handleSubChildDropdown = (index) => {
//     // Toggle the specific index in the showSubChild array
//     const updatedShowSubChild = [...showSubChild];
//     updatedShowSubChild[index] = !updatedShowSubChild[index];
//     setShowSubChild(updatedShowSubChild);
//   };

//   return (
//     <aside
//       className={`navbar-aside ${isVisible ? "show" : ""}`}
//       id="offcanvas_aside"
//     >
//       <div className="aside-top">
//         <Link to="/" className="brand-wrap">
//           <img src={logo} className="logo" alt="Nest Dashboard" />
//         </Link>

//         <Icon
//           onClick={toggleSidebar}
//           icon="gridicons:cross"
//           width="24"
//           height="24"
//           style={{ color: "black" }}
//           className="crose_icons"
//         />
//       </div>
//       <nav>
//         <ul className="menu-aside">
//           {userToken && (
//             <>
//               <li className={`menu-item ${activeLink === "/" ? "active" : ""}`}>
//                 <Link
//                   to="/"
//                   className="menu-link"
//                   onClick={() => {
//                     setActiveLink("/");
//                     toggleSidebar();
//                   }}
//                 >
//                   <i className="icon material-icons md-home"></i>
//                   <span className="text">Dashboard</span>
//                 </Link>
//               </li>
//               <li
//                 className={`menu-item has-submenu ${
//                   showSubmenu[4] ? "active" : ""
//                 }`}
//               >
//                 <a onClick={() => handleDropdown(4)} className="menu-link">
//                   <i className="icon material-icons md-add_box"></i>
//                   <span className="text">Setup</span>
//                 </a>
//                 <div className={`submenu ${showSubmenu[4] ? "show" : "hide"}`}>
//                   <Link
//                     to="/countries"
//                     className={`${activeLink === "/countries" ? "active" : ""}`}
//                     onClick={() => {
//                       setActiveLink("/countries");
//                       toggleSidebar();
//                     }}
//                   >
//                     Countries
//                   </Link>
//                   <Link
//                     to="/cities"
//                     className={`${activeLink === "/cities" ? "active" : ""}`}
//                     onClick={() => {
//                       setActiveLink("/cities");
//                       toggleSidebar();
//                     }}
//                   >
//                     Cities
//                   </Link>
//                   <Link
//                     to="/paymentModeList"
//                     className={`${
//                       activeLink === "/paymentModeList" ? "active" : ""
//                     }`}
//                     onClick={() => {
//                       setActiveLink("/paymentModeList");
//                       toggleSidebar();
//                     }}
//                   >
//                     Payment Modes
//                   </Link>
//                   <Link
//                     to="/ConsultationCategoryList"
//                     className={`${
//                       activeLink === "/ConsultationCategoryList" ? "active" : ""
//                     }`}
//                     onClick={() => {
//                       setActiveLink("/ConsultationCategoryList");
//                       toggleSidebar();
//                     }}
//                   >
//                     Consultation Category
//                   </Link>
//                   <Link
//                     to="/user"
//                     className={`${activeLink === "/user" ? "active" : ""}`}
//                     onClick={() => {
//                       setActiveLink("/user");
//                       toggleSidebar();
//                     }}
//                   >
//                     System Settings
//                   </Link>
//                   <Link
//                     to="/timeSloteList"
//                     className={`${
//                       activeLink === "/timeSloteList" ? "active" : ""
//                     }`}
//                     onClick={() => {
//                       setActiveLink("/timeSloteList");
//                       toggleSidebar();
//                     }}
//                   >
//                     Time Slots
//                   </Link>
//                   <Link
//                     to="/languageList"
//                     className={`${
//                       activeLink === "/languageList" ? "active" : ""
//                     }`}
//                     onClick={() => {
//                       setActiveLink("/languageList");
//                       toggleSidebar();
//                     }}
//                   >
//                     Languages
//                   </Link>
//                 </div>
//               </li>
//               <li
//                 className={`menu-item has-submenu ${
//                   showSubmenu[1] ? "active" : ""
//                 }`}
//               >
//                 <a onClick={() => handleDropdown(1)} className="menu-link">
//                   <i className="icon material-icons md-add_box"></i>
//                   <span className="text">Doctors</span>
//                 </a>
//                 <div className={`submenu ${showSubmenu[1] ? "show" : "hide"}`}>
//                   <Link
//                     to="/docter"
//                     className={`${activeLink === "/docter" ? "active" : ""}`}
//                     onClick={() => {
//                       setActiveLink("/docter");
//                       toggleSidebar();
//                     }}
//                   >
//                     List of Doctors
//                   </Link>
//                 </div>
//               </li>
//               <li
//                 className={`menu-item has-submenu ${
//                   showSubmenu[2] ? "active" : ""
//                 }`}
//               >
//                 <a onClick={() => handleDropdown(2)} className="menu-link">
//                   <i
//                     className="fa-solid fa-users"
//                     style={{ marginRight: "17px" }}
//                   ></i>
//                   <span className="text">Patient</span>
//                 </a>
//                 <div className={`submenu ${showSubmenu[2] ? "show" : "hide"}`}>
//                   <Link
//                     to="/patientList"
//                     className={`${
//                       activeLink === "/patientList" ? "active" : ""
//                     }`}
//                     onClick={() => {
//                       setActiveLink("/patientList");
//                       toggleSidebar();
//                     }}
//                   >
//                     List of Patients
//                   </Link>
//                 </div>
//               </li>
//               <li
//                 className={`menu-item has-submenu ${
//                   showSubmenu[3] ? "active" : ""
//                 }`}
//               >
//                 <a onClick={() => handleDropdown(3)} className="menu-link">
//                   <i className="material-icons md-notifications animation-shake"></i>
//                   <span className="text">Notifications</span>
//                 </a>
//                 <div className={`submenu ${showSubmenu[3] ? "show" : "hide"}`}>
//                   <Link
//                     to="/patientNotificationList"
//                     className={`${
//                       activeLink === "/patientNotificationList" ? "active" : ""
//                     }`}
//                     onClick={() => {
//                       setActiveLink("/patientNotificationList");
//                       toggleSidebar();
//                     }}
//                   >
//                     Patient Notifications List
//                   </Link>
//                   <Link
//                     to="/docterNotification"
//                     className={`${
//                       activeLink === "/docterNotification" ? "active" : ""
//                     }`}
//                     onClick={() => {
//                       setActiveLink("/docterNotification");
//                       toggleSidebar();
//                     }}
//                   >
//                     Doctors Notifications List
//                   </Link>
//                 </div>
//               </li>
//               <
