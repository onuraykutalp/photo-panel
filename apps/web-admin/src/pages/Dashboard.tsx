import { useAuthStore } from "../store/authStore";

export default function Dashboard() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-600 mt-1">Hoşgeldiniz, <span className="font-medium">{user?.name}</span></p>
        </div>
        <button
          onClick={handleLogout}
          className="mt-4 md:mt-0 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Çıkış Yap
        </button>
      </div>

      {/* KPI / Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-xl transition">
          <h3 className="text-gray-500 text-sm">Toplam Kullanıcı</h3>
          <p className="text-2xl font-bold text-gray-800">125</p>
        </div>
        <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-xl transition">
          <h3 className="text-gray-500 text-sm">Aktif Masalar</h3>
          <p className="text-2xl font-bold text-gray-800">32</p>
        </div>
        <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-xl transition">
          <h3 className="text-gray-500 text-sm">Bugünkü Satış</h3>
          <p className="text-2xl font-bold text-gray-800">₺7,450</p>
        </div>
        <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-xl transition">
          <h3 className="text-gray-500 text-sm">Toplam Fotoğraf</h3>
          <p className="text-2xl font-bold text-gray-800">580</p>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Son Eklenen Masalar</h2>
          {/* Buraya TableList componentini veya tabloyu ekleyebilirsin */}
          <p className="text-gray-500">Henüz veri yok.</p>
        </div>
        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Son Satışlar / Fotoğraflar</h2>
          {/* Özet listeler veya grafikler buraya */}
          <p className="text-gray-500">Henüz veri yok.</p>
        </div>
      </div>
    </div>
  );
}
