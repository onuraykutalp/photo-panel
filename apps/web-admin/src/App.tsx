import { useEffect, useState, ReactElement } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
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

// Protected Route Component
function ProtectedRoute({ children }: { children: ReactElement }) {
  const user = useAuthStore((state) => state.user);
  return user ? children : <Navigate to="/login" replace />;
}

// App Content - Header'ı sadece login olmayan sayfalarda göster
function AppContent() {
  const location = useLocation();
  const user = useAuthStore((state) => state.user);
  const showHeader = user && location.pathname !== "/login";

  return (
    <>
      {showHeader && <Header />}
      <Routes>
        {/* Login sayfası */}
        <Route 
          path="/login" 
          element={user ? <Navigate to="/dashboard" replace /> : <Login />} 
        />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route 
          path="/users" 
          element={
            <ProtectedRoute>
              <User />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/tables" 
          element={
            <ProtectedRoute>
              <Table />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/photos" 
          element={
            <ProtectedRoute>
              <Photos />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/photos/:id" 
          element={
            <ProtectedRoute>
              <PhotoDetail />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/printed-photos" 
          element={
            <ProtectedRoute>
              <PrintedPhotos />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/cash-registers" 
          element={
            <ProtectedRoute>
              <CashRegisters />
            </ProtectedRoute>
          } 
        />

        {/* Default route */}
        <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
      </Routes>
    </>
  );
}

function App() {
  const hydrate = useAuthStore((state) => state.hydrate);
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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#434E78] to-[#607B8F]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <div className="text-white text-lg">Yükleniyor...</div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
