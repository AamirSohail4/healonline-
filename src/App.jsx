import "./assets/css/main.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "font-awesome/css/font-awesome.min.css";
import "nprogress/nprogress.css";
// import "./build/css/custom.min.css";

import { Router } from "./router/Router";
import { AddressProvider } from "./context/AddressContext";
import { PaymntModeProvider } from "./context/PaymentContext";
import { DocterInfoProvider } from "./context/DocterInfoContext";
import { MyAccountProvider } from "./context/AccountContext";
export const App = () => {
  return (
    <MyAccountProvider>
      <DocterInfoProvider>
        <AddressProvider>
          <PaymntModeProvider>
            <Router />
          </PaymntModeProvider>
        </AddressProvider>
      </DocterInfoProvider>
    </MyAccountProvider>
  );
};
