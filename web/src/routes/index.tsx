import { BrowserRouter } from "react-router";
import { AuthRoutes } from "./authRoutes";
import EmployeeRoutes from "./employeeRoute";

export function Routes() {
  return (
    <BrowserRouter>
      <EmployeeRoutes />
    </BrowserRouter>
  );
}
