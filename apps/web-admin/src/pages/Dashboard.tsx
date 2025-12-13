import { useEffect, useState } from "react";
import { useAuthStore } from "../store/authStore";
import http from "../api/http";

const API_URL = "http://localhost:4000";

interface DashboardStatistics {
  totalUsers: number;
  totalPhotos: number;
  soldPhotosCount: number;
  printedPhotosCount: number;
  soldPrintedPhotosCount: number;
  totalTables: number;
  totalSales: number;
  todaySales: number;
  todayCashSales: number;
  todayCreditSales: number;
  todaySoldPhotosCount: number;
}

interface DashboardData {
  statistics: DashboardStatistics;
  recent: {
    cashRegisters: any[];
    photos: any[];
    printedPhotos: any[];
  };
}

const getPhotoUrl = (filePath: string) => {
  if (/^https?:\/\//.test(filePath)) return filePath;
  return `${API_URL}${filePath.startsWith("/") ? "" : "/"}${filePath}`;
};

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    minimumFractionDigits: 2,
  }).format(amount);
};

const formatDate = (date: string | Date) => {
  const d = new Date(date);
  return d.toLocaleDateString('tr-TR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export default function Dashboard() {
  const user = useAuthStore((state) => state.user);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await http.get("/admin/dashboard");
        setData(response.data);
      } catch (err: any) {
        console.error("Dashboard data fetch error:", err);
        setError(err.response?.data?.error || "Dashboard verileri yüklenemedi");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="p-6 bg-gray-100 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-gray-100 min-h-screen flex items-center justify-center">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <h3 className="text-red-800 font-semibold mb-2">Hata</h3>
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  const stats = data?.statistics;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Hoşgeldiniz, <span className="font-medium text-blue-600">{user?.name}</span>
          </p>
        </div>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 md:mt-0 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Yenile
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Toplam Kullanıcı */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 shadow-lg hover:shadow-xl transition border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-blue-600 text-sm font-medium mb-1">Toplam Kullanıcı</h3>
              <p className="text-3xl font-bold text-blue-800">{stats?.totalUsers || 0}</p>
            </div>
            <div className="bg-blue-200 rounded-full p-3">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Toplam Masalar */}
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 shadow-lg hover:shadow-xl transition border border-green-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-green-600 text-sm font-medium mb-1">Toplam Masalar</h3>
              <p className="text-3xl font-bold text-green-800">{stats?.totalTables || 0}</p>
            </div>
            <div className="bg-green-200 rounded-full p-3">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
          </div>
        </div>

        {/* Bugünkü Satış */}
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 shadow-lg hover:shadow-xl transition border border-purple-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-purple-600 text-sm font-medium mb-1">Bugünkü Satış</h3>
              <p className="text-3xl font-bold text-purple-800">{formatCurrency(stats?.todaySales || 0)}</p>
              <p className="text-xs text-purple-600 mt-1">
                Nakit: {formatCurrency(stats?.todayCashSales || 0)} | Kart: {formatCurrency(stats?.todayCreditSales || 0)}
              </p>
            </div>
            <div className="bg-purple-200 rounded-full p-3">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Toplam Satış */}
        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-6 shadow-lg hover:shadow-xl transition border border-indigo-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-indigo-600 text-sm font-medium mb-1">Toplam Satış</h3>
              <p className="text-3xl font-bold text-indigo-800">{formatCurrency(stats?.totalSales || 0)}</p>
            </div>
            <div className="bg-indigo-200 rounded-full p-3">
              <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Photo Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Toplam Fotoğraf */}
        <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition border border-gray-200">
          <h3 className="text-gray-500 text-sm font-medium mb-2">Toplam Fotoğraf</h3>
          <p className="text-2xl font-bold text-gray-800">{stats?.totalPhotos || 0}</p>
          <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full" style={{ width: '100%' }}></div>
          </div>
        </div>

        {/* Satılan Fotoğraf */}
        <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition border border-gray-200">
          <h3 className="text-gray-500 text-sm font-medium mb-2">Satılan Fotoğraf</h3>
          <p className="text-2xl font-bold text-green-600">{stats?.soldPhotosCount || 0}</p>
          <p className="text-xs text-gray-500 mt-1">
            Bugün: {stats?.todaySoldPhotosCount || 0}
          </p>
          <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-green-500 rounded-full" 
              style={{ 
                width: `${stats && stats.totalPhotos > 0 ? (stats.soldPhotosCount / stats.totalPhotos) * 100 : 0}%` 
              }}
            ></div>
          </div>
        </div>

        {/* Basılan Fotoğraf */}
        <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition border border-gray-200">
          <h3 className="text-gray-500 text-sm font-medium mb-2">Basılan Fotoğraf</h3>
          <p className="text-2xl font-bold text-purple-600">{stats?.printedPhotosCount || 0}</p>
          <p className="text-xs text-gray-500 mt-1">
            Satılan: {stats?.soldPrintedPhotosCount || 0}
          </p>
          <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-purple-500 rounded-full" 
              style={{ 
                width: `${stats && stats.printedPhotosCount > 0 ? (stats.soldPrintedPhotosCount / stats.printedPhotosCount) * 100 : 0}%` 
              }}
            ></div>
          </div>
        </div>

        {/* Satış Oranı */}
        <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition border border-gray-200">
          <h3 className="text-gray-500 text-sm font-medium mb-2">Satış Oranı</h3>
          <p className="text-2xl font-bold text-orange-600">
            {stats && stats.totalPhotos > 0 
              ? `${((stats.soldPhotosCount / stats.totalPhotos) * 100).toFixed(1)}%`
              : '0%'}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {stats?.soldPhotosCount || 0} / {stats?.totalPhotos || 0}
          </p>
          <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-orange-500 rounded-full" 
              style={{ 
                width: `${stats && stats.totalPhotos > 0 ? (stats.soldPhotosCount / stats.totalPhotos) * 100 : 0}%` 
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Son Satışlar */}
        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Son Satışlar
          </h2>
          {data?.recent.cashRegisters && data.recent.cashRegisters.length > 0 ? (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {data.recent.cashRegisters.map((register) => (
                <div
                  key={register.id}
                  className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-gray-800">#{register.id}</span>
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          {register.table?.code || `Masa ${register.tableId}`}
                        </span>
                        <span className={`text-xs px-2 py-1 rounded ${
                          register.paymentType === 'Credit' 
                            ? 'bg-purple-100 text-purple-800' 
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {register.paymentType === 'Credit' ? 'Kart' : 'Nakit'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{formatDate(register.registerDate)}</p>
                      <p className="text-lg font-bold text-green-600 mt-1">
                        {formatCurrency(Number(register.price))}
                      </p>
                      {register.soldPhotos && register.soldPhotos.length > 0 && (
                        <div className="flex gap-1 mt-2">
                          {register.soldPhotos.slice(0, 3).map((photo: any) => (
                            <img
                              key={photo.id}
                              src={getPhotoUrl(photo.filePath)}
                              alt={photo.fileName}
                              className="w-8 h-8 rounded object-cover border border-gray-200"
                              onError={(e) => {
                                e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="%23999" stroke-width="2"%3E%3Crect x="3" y="3" width="18" height="18" rx="2" ry="2"%3E%3Ccircle cx="8.5" cy="8.5" r="1.5"%3E%3Cpath d="M21 15l-5-5L5 21"%3E%3C/svg%3E';
                              }}
                            />
                          ))}
                          {register.soldPhotos.length > 3 && (
                            <div className="w-8 h-8 rounded bg-gray-100 border border-gray-200 flex items-center justify-center text-xs text-gray-600">
                              +{register.soldPhotos.length - 3}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="text-sm text-gray-500">
                      {register.soldByUser?.name || register.soldByUser?.username || '-'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">Henüz satış kaydı yok.</p>
          )}
        </div>

        {/* Son Fotoğraflar ve Basılanlar */}
        <div className="space-y-6">
          {/* Son Eklenen Fotoğraflar */}
          <div className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Son Eklenen Fotoğraflar
            </h2>
            {data?.recent.photos && data.recent.photos.length > 0 ? (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3 max-h-64 overflow-y-auto">
                {data.recent.photos.map((photo) => (
                  <div key={photo.id} className="relative group">
                    <img
                      src={getPhotoUrl(photo.filePath)}
                      alt={photo.fileName}
                      className="w-full aspect-square object-cover rounded-lg border-2 border-gray-200 hover:border-blue-400 transition cursor-pointer"
                      onError={(e) => {
                        e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="%23999" stroke-width="2"%3E%3Crect x="3" y="3" width="18" height="18" rx="2" ry="2"%3E%3Ccircle cx="8.5" cy="8.5" r="1.5"%3E%3Cpath d="M21 15l-5-5L5 21"%3E%3C/svg%3E';
                      }}
                    />
                    {photo.isSold && (
                      <div className="absolute top-1 right-1 bg-green-500 text-white text-xs px-1.5 py-0.5 rounded">
                        Satıldı
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-1 rounded-b-lg opacity-0 group-hover:opacity-100 transition">
                      <p className="truncate">{photo.fileName}</p>
                      <p className="text-xs">{photo.table?.code}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">Henüz fotoğraf yok.</p>
            )}
          </div>

          {/* Son Basılan Fotoğraflar */}
          <div className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              Son Basılan Fotoğraflar
            </h2>
            {data?.recent.printedPhotos && data.recent.printedPhotos.length > 0 ? (
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {data.recent.printedPhotos.map((printed) => (
                  <div
                    key={printed.id}
                    className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
                  >
                    <img
                      src={getPhotoUrl(printed.photo.filePath)}
                      alt={printed.photo.fileName}
                      className="w-16 h-16 rounded object-cover border border-gray-200"
                      onError={(e) => {
                        e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="%23999" stroke-width="2"%3E%3Crect x="3" y="3" width="18" height="18" rx="2" ry="2"%3E%3Ccircle cx="8.5" cy="8.5" r="1.5"%3E%3Cpath d="M21 15l-5-5L5 21"%3E%3C/svg%3E';
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">
                        {printed.photo.fileName}
                      </p>
                      <p className="text-xs text-gray-500">
                        Masa: {printed.table?.code || `ID: ${printed.tableId}`}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatDate(printed.printedAt)} • Adet: {printed.quantity}
                      </p>
                      {printed.printer && (
                        <p className="text-xs text-gray-500">
                          Basan: {printed.printer.name || printed.printer.username}
                        </p>
                      )}
                    </div>
                    {printed.isSold && (
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                        Satıldı
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">Henüz basılan fotoğraf yok.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
