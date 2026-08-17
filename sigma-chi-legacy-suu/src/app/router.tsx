import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "@/pages/Home";
import NotFoundPage from "@/pages/NotFound";
import MobileHomePage from "@/pages/Mobile";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/mobile" element={<MobileHomePage />} />
      <Route path="/404" element={<NotFoundPage />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}


