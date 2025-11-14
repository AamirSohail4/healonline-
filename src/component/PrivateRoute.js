import { useContext } from "react";
import { Navigate, Route } from "react-router-dom";
import { MyAccountContext } from "../context/AccountContext";

const PrivateRoute = ({ element: Element, ...rest }) => {
  const { userToken } = useContext(MyAccountContext);

  return (
    <Route
      {...rest}
      element={(props) =>
        userToken ? <Element {...props} /> : <Navigate to="/login" replace />
      }
    />
  );
};

export default PrivateRoute;
