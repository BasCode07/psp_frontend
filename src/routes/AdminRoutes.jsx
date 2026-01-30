import { Routes, Route } from "react-router-dom";
import AdminDashboard from "../pages/Admin/Dashboard";

export default function AdminRoutes() {
  return (
    <Routes>
      <Route index element={<AdminDashboard />} />
      <Route path="users" element={<AdminDashboard />} />
      <Route path="payments" element={<AdminDashboard />} />
    </Routes>
  );
}
