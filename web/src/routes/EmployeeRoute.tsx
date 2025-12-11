import { Route, Routes } from "react-router";
import { Refund } from "../pages/refund";
import { NotFound } from "../pages/notFound";
import { AppLayout } from "../components/appLayout";

export default function EmployeeRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Refund />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
