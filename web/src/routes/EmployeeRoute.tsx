import { Route, Routes } from "react-router";
import { Refund } from "../pages/Refund";
import { NotFound } from "../pages/notFound";
import { AppLayout } from "../components/AppLayout";
import { Confirm } from "../pages/confirm";

export default function EmployeeRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route path="/" element={<Refund />} />
        <Route path="/confirm" element={<Confirm />} />
      </Route>
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
