import { BrowserRouter, Routes, Route } from "react-router-dom";
import RootRedirect from "./RootRedirect";
import Home from "./Pages/Home";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import CreateProfile from "./Pages/CreateProfile";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./Pages/AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        
        <Route
          path="/create-profile"
          element={
            <ProtectedRoute>
              <CreateProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
