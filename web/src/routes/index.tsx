import { BrowserRouter } from "react-router";
import { AuthRoutes } from "./AuthRoutes";
import EmployeeRoutes from "./EmployeeRoute";

export function Routes() {
  return (
    <BrowserRouter>
      <AuthRoutes />
      <EmployeeRoutes />
    </BrowserRouter>
  );
}
