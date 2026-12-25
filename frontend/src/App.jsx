import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";
import GuestRoute from "./routes/GuestRoute.jsx";
import RoleRoute from "./routes/RoleRoute.jsx";

const HomePage = lazy(() => import("./pages/HomePage.jsx"));
const EventsPage = lazy(() => import("./pages/EventsPage.jsx"));
const MerchandisePage = lazy(() => import("./pages/MerchandisePage.jsx"));
const MembershipPage = lazy(() => import("./pages/MembershipPage.jsx"));
const GiftPage = lazy(() => import("./pages/GiftPage.jsx"));
const LoginPage = lazy(() => import("./pages/LoginPage.jsx"));
const RegisterPage = lazy(() => import("./pages/RegisterPage.jsx"));
const TermsPage = lazy(() => import("./pages/TermsPage.jsx"));
const PrivacyPolicyPage = lazy(() => import("./pages/PrivacyPolicyPage.jsx"));
const DashboardPage = lazy(() => import("./pages/DashboardPage.jsx"));
const ProfilePage = lazy(() => import("./pages/ProfilePage.jsx"));
const BookingsPage = lazy(() => import("./pages/BookingsPage.jsx"));
const AdminEventsPage = lazy(() => import("./pages/AdminEventsPage.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Suspense
          fallback={
            <p className="font-display p-10 text-center text-sm font-bold uppercase tracking-[1px] text-[#626168]">
              Loading page...
            </p>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/merchandise" element={<MerchandisePage />} />
            <Route path="/membership" element={<MembershipPage />} />
            <Route path="/gift" element={<GiftPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPolicyPage />} />

            <Route element={<GuestRoute />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Route>

            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/bookings" element={<BookingsPage />} />
              <Route element={<RoleRoute roles={["admin"]} />}>
                <Route path="/admin/events" element={<AdminEventsPage />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}
