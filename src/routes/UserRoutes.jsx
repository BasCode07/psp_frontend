import { Routes, Route } from "react-router-dom";
import UserDashboard from "../pages/User/Dashboard";
import UserPayments from "../pages/User/UserPayments";

export default function UserRoutes() {
  return (
    <Routes>
      <Route index element={<UserDashboard />} />
      <Route path="my-payments" element={<UserPayments />} />
      <Route path="profile" element={<UserDashboard />} />
    </Routes>
  );
}
