import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";

import HomePage from "./pages/HomePage.jsx";
import BrowseItems from "./pages/BrowseItems.jsx";
import ItemDetails from "./pages/ItemDetails.jsx";
import ReportLostItem from "./pages/ReportLostItem.jsx";
import ReportFoundItem from "./pages/ReportFoundItem.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Profile from "./pages/Profile.jsx";

// Alerts Page

function AlertsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-center">
      <h2 className="text-3xl font-bold text-slate-900 mb-2">
        My Alerts & Activity
      </h2>

      <p className="text-slate-500 text-sm">
        Notifications and claim statuses will appear here.
      </p>
    </div>
  );
}

// Application Routes

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Layout>
          <Routes>

            {/* Public Routes */}

            <Route path="/" element={<HomePage />} />

            <Route path="/items" element={<BrowseItems />} />

            <Route path="/items/:id" element={<ItemDetails />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            {/* Protected Routes */}

            <Route
              path="/report"
              element={
                <ProtectedRoute>
                  <ReportLostItem />
                </ProtectedRoute>
              }
            />

            <Route
              path="/report/lost"
              element={
                <ProtectedRoute>
                  <ReportLostItem />
                </ProtectedRoute>
              }
            />

            <Route
              path="/report/found"
              element={
                <ProtectedRoute>
                  <ReportFoundItem />
                </ProtectedRoute>
              }
            />

            <Route
              path="/alerts"
              element={
                <ProtectedRoute>
                  <AlertsPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />

          </Routes>
        </Layout>
      </AuthProvider>
    </BrowserRouter>
  );
}