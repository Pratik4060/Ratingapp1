import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import PrivateRoute from "./Components/PrivateRoute";
import Navbar from "./Components/Navbar";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Stores from "./Pages/Stores";
import AdminDashboard from "./Pages/AdminDashBoard";
import OwnerDashboard from "./Pages/OwnerDashBoard";
import Profile from "./Pages/Profile";
import Unauthorized from "./Pages/Unauthorized";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster position="top-right" />
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
          <Navbar />
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/unauthorized" element={<Unauthorized />} />

            {/* Protected Routes - All authenticated users */}
            <Route
              path="/profile"
              element={
                <PrivateRoute
                  allowedRoles={["NORMAL_USER", "STORE_OWNER", "SYSTEM_ADMIN"]}
                >
                  <Profile />
                </PrivateRoute>
              }
            />

            {/* Stores - Accessible by all authenticated users */}
            <Route
              path="/stores"
              element={
                <PrivateRoute
                  allowedRoles={["NORMAL_USER", "STORE_OWNER", "SYSTEM_ADMIN"]}
                >
                  <Stores />
                </PrivateRoute>
              }
            />

            {/* Admin Only Routes */}
            <Route
              path="/admin"
              element={
                <PrivateRoute allowedRoles={["SYSTEM_ADMIN"]}>
                  <AdminDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/*"
              element={
                <PrivateRoute allowedRoles={["SYSTEM_ADMIN"]}>
                  <AdminDashboard />
                </PrivateRoute>
              }
            />

            {/* Store Owner Only Routes */}
            <Route
              path="/owner"
              element={
                <PrivateRoute allowedRoles={["STORE_OWNER"]}>
                  <OwnerDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/owner/*"
              element={
                <PrivateRoute allowedRoles={["STORE_OWNER"]}>
                  <OwnerDashboard />
                </PrivateRoute>
              }
            />

            {/* Default redirect */}
            <Route
              path="/"
              element={
                <PrivateRoute
                  allowedRoles={["NORMAL_USER", "STORE_OWNER", "SYSTEM_ADMIN"]}
                >
                  <Navigate to="/stores" replace />
                </PrivateRoute>
              }
            />

            {/* Catch all - 404 */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
