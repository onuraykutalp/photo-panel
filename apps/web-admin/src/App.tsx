import { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "./store/authStore";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { User } from "./pages/User";
import Header from "./components/common/Header";
import Table from "./pages/Table";
import Photos from "./pages/Photos";
import PhotoDetail from "./components/Photos/PhotoDetail";
import PrintedPhotos from "./pages/PrintedPhotos";
import CashRegisters from "./pages/CashRegisters";

function App() {
  const hydrate = useAuthStore((state) => state.hydrate);
  const user = useAuthStore((state) => state.user);
  const [isHydrating, setIsHydrating] = useState(true);

  useEffect(() => {
    const init = async () => {
      await hydrate();
      setIsHydrating(false);
    };
    init();
  }, [hydrate]);

  // Hydrate tamamlanana kadar bekle
  if (isHydrating) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <>
    <Header />
    <Router>
      <Routes>
        {/* Login sayfası */}
        <Route 
          path="/login" 
          element={user ? <Navigate to="/dashboard" replace /> : <Login />} 
        />

        {/* Protected Dashboard */}
        <Route
          path="/dashboard"
          element={user ? <Dashboard /> : <Navigate to="/login" replace />}
        />

        {/* Default route */}
        <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
        <Route path="/users" element={<User />} />
        <Route path="/tables" element={<Table />} />
        <Route path="/photos" element={<Photos />} />
        <Route path="/photos/:id" element={<PhotoDetail />} />
        <Route path="/printed-photos" element={<PrintedPhotos />} />
        <Route path="/cash-registers" element={<CashRegisters />} />
      </Routes>
    </Router>
    </> 
  );
}

export default App;
