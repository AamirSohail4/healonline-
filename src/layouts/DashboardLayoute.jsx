import { Outlet } from "react-router-dom";

export const DashboardLayoute = () => {
  return (
    <div className="app_layout">
      <Outlet />
    </div>
  );
};
