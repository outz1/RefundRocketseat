import { Route, Routes } from "react-router";
import { Dashboard } from "../pages/dashboard";
import { AppLayout } from "../components/AppLayout";
import { NotFound } from "../pages/notFound";

export default function ManagerRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
