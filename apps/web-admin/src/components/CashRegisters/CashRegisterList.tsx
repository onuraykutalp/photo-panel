import { useEffect, useState } from "react";
import { useCashRegisterStore } from "../../store/useCashRegisterStore";
import type { CashRegisterWithRelations } from "../../../../../packages/types/models";

const API_URL = "http://localhost:4000";

const getPhotoUrl = (filePath: string) => {
  if (/^https?:\/\//.test(filePath)) return filePath;
  return `${API_URL}${filePath.startsWith("/") ? "" : "/"}${filePath}`;
};

// Bugünün tarihini YYYY-MM-DD formatında döndürür
const getTodayDateString = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export default function CashRegisterList() {
  const cashRegisters = useCashRegisterStore((state) => state.cashRegisters) as CashRegisterWithRelations[];
  const fetchCashRegisters = useCashRegisterStore((state) => state.fetchCashRegisters);
  const closeDay = useCashRegisterStore((state) => state.closeDay);
  const deleteCashRegister = useCashRegisterStore((state) => state.deleteCashRegister);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterDate, setFilterDate] = useState<string>(getTodayDateString());
  const [closingDay, setClosingDay] = useState(false);
  const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        await fetchCashRegisters(filterDate);
        setError(null);
      } catch (err: any) {
        console.error('Error fetching cash registers:', err);
        setError(err.message || "Kasa kayıtları yüklenemedi");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [filterDate, fetchCashRegisters]);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilterDate(e.target.value);
  };

  const handleCloseDay = async () => {
    if (!confirm("Bu günü kapatmak istediğinize emin misiniz? Kapatıldıktan sonra o güne ait işlem yapılamaz.")) {
      return;
    }

    setClosingDay(true);
    try {
      await closeDay(filterDate);
      alert("Gün başarıyla kapatıldı");
      await fetchCashRegisters(filterDate);
    } catch (err: any) {
      alert(err.message || "Gün kapatılırken hata oluştu");
    } finally {
      setClosingDay(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Bu satış kaydını silmek istediğinize emin misiniz?")) {
      return;
    }

    try {
      await deleteCashRegister(id);
      await fetchCashRegisters(filterDate);
    } catch (err: any) {
      alert(err.message || "Satış kaydı silinirken hata oluştu");
    }
  };

  const toggleExpand = (id: number) => {
    setExpandedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
    }).format(amount);
  };

  const formatDate = (date: string | Date) => {
    const d = new Date(date);
    return d.toLocaleDateString('tr-TR', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Günün kapatılıp kapatılmadığını kontrol et
  const isDayClosed = cashRegisters.some(cr => cr.isDayClosed);

  // Toplam istatistikler
  const totalSales = cashRegisters.reduce((sum, cr) => sum + Number(cr.price), 0);
  const totalCash = cashRegisters.filter(cr => cr.paymentType === 'Cash').reduce((sum, cr) => sum + Number(cr.price), 0);
  const totalCredit = cashRegisters.filter(cr => cr.paymentType === 'Credit').reduce((sum, cr) => sum + Number(cr.price), 0);
  const totalPhotos = cashRegisters.reduce((sum, cr) => sum + (cr.soldPhotos?.length || 0), 0);

  return (
    <div className="p-4 max-w-[1920px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 md:mb-0">Satış Kayıtları</h1>
        
        <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
          <label htmlFor="date-filter" className="text-gray-700 font-medium text-sm">
            Tarih:
          </label>
          <input
            id="date-filter"
            type="date"
            className="border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={filterDate}
            onChange={handleDateChange}
          />
          {filterDate === getTodayDateString() && (
            <span className="text-sm text-gray-500">(Bugün)</span>
          )}
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm transition"
            onClick={() => fetchCashRegisters(filterDate)}
          >
            Yenile
          </button>
          {filterDate === getTodayDateString() && !isDayClosed && (
            <button
              className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 disabled:opacity-50 text-sm transition"
              onClick={handleCloseDay}
              disabled={closingDay}
            >
              {closingDay ? "Kapatılıyor..." : "Günü Kapat"}
            </button>
          )}
          {isDayClosed && (
            <span className="text-sm text-red-600 font-medium">(Gün Kapatıldı)</span>
          )}
        </div>
      </div>

      {/* Özet İstatistikler */}
      {!loading && cashRegisters.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
            <p className="text-xs text-blue-600 font-medium mb-1">Toplam Satış</p>
            <p className="text-2xl font-bold text-blue-700">{formatCurrency(totalSales)}</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
            <p className="text-xs text-green-600 font-medium mb-1">Nakit</p>
            <p className="text-2xl font-bold text-green-700">{formatCurrency(totalCash)}</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
            <p className="text-xs text-purple-600 font-medium mb-1">Kart</p>
            <p className="text-2xl font-bold text-purple-700">{formatCurrency(totalCredit)}</p>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border border-orange-200">
            <p className="text-xs text-orange-600 font-medium mb-1">Satılan Fotoğraf</p>
            <p className="text-2xl font-bold text-orange-700">{totalPhotos}</p>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center my-12 text-gray-500 text-lg">Yükleniyor...</div>
      ) : error ? (
        <div className="text-red-500 my-6">{error}</div>
      ) : cashRegisters.length === 0 ? (
        <div className="text-gray-500 my-6 text-center py-12">
          Seçilen tarihte satış kaydı bulunamadı.
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {/* Tablo Başlığı */}
          <div className="hidden md:grid md:grid-cols-12 gap-4 bg-gray-50 border-b border-gray-200 px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider">
            <div className="col-span-1">ID</div>
            <div className="col-span-2">Tarih/Saat</div>
            <div className="col-span-1">Masa</div>
            <div className="col-span-1">Fiyat</div>
            <div className="col-span-1">Ödeme</div>
            <div className="col-span-2">Satış Yapan</div>
            <div className="col-span-2">Fotoğraflar</div>
            <div className="col-span-2">İşlemler</div>
          </div>

          {/* Satış Kayıtları */}
          <div className="divide-y divide-gray-200">
            {cashRegisters.map((register) => {
              const isExpanded = expandedIds.has(register.id);
              const photoCount = register.soldPhotos?.length || 0;
              
              return (
                <div
                  key={register.id}
                  className={`transition-colors ${
                    register.isDayClosed 
                      ? "bg-gray-50 opacity-75" 
                      : "bg-white hover:bg-gray-50"
                  }`}
                >
                  {/* Kompakt Görünüm (Desktop) */}
                  <div className="hidden md:grid md:grid-cols-12 gap-4 px-4 py-3 items-center text-sm">
                    <div className="col-span-1 font-medium text-gray-900">
                      #{register.id}
                    </div>
                    <div className="col-span-2 text-gray-600">
                      {formatDate(register.registerDate)}
                    </div>
                    <div className="col-span-1">
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {register.table?.code || `ID: ${register.tableId}`}
                      </span>
                    </div>
                    <div className="col-span-1 font-semibold text-green-600">
                      {formatCurrency(Number(register.price))}
                    </div>
                    <div className="col-span-1">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        register.paymentType === 'Credit' 
                          ? 'bg-purple-100 text-purple-800' 
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {register.paymentType === 'Credit' ? 'Kart' : 'Nakit'}
                      </span>
                    </div>
                    <div className="col-span-2 text-gray-600">
                      {register.soldByUser?.name || register.soldByUser?.username || "-"}
                    </div>
                    <div className="col-span-2">
                      {photoCount > 0 ? (
                        <div className="flex items-center gap-2">
                          <div className="flex -space-x-2">
                            {register.soldPhotos?.slice(0, 4).map((photo) => (
                              <img
                                key={photo.id}
                                src={getPhotoUrl(photo.filePath)}
                                alt={photo.fileName || `Photo ${photo.id}`}
                                className="w-8 h-8 rounded border-2 border-white object-cover"
                                onError={(e) => {
                                  e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="%23999" stroke-width="2"%3E%3Crect x="3" y="3" width="18" height="18" rx="2" ry="2"%3E%3Ccircle cx="8.5" cy="8.5" r="1.5"%3E%3Cpath d="M21 15l-5-5L5 21"%3E%3C/svg%3E';
                                }}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-gray-500">
                            {photoCount > 4 ? `+${photoCount - 4}` : photoCount}
                          </span>
                          <button
                            onClick={() => toggleExpand(register.id)}
                            className="text-xs text-blue-600 hover:text-blue-800 ml-2"
                          >
                            {isExpanded ? 'Gizle' : 'Tümünü Göster'}
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-gray-400">Fotoğraf yok</span>
                      )}
                    </div>
                    <div className="col-span-2 flex gap-2">
                      <button
                        onClick={() => toggleExpand(register.id)}
                        className="text-xs text-blue-600 hover:text-blue-800 px-2 py-1 rounded hover:bg-blue-50"
                      >
                        {isExpanded ? '▼ Detaylar' : '▶ Detaylar'}
                      </button>
                      <button
                        onClick={() => handleDelete(register.id)}
                        className="text-xs text-red-600 hover:text-red-800 px-2 py-1 rounded hover:bg-red-50"
                      >
                        Sil
                      </button>
                    </div>
                  </div>

                  {/* Mobil Görünüm */}
                  <div className="md:hidden p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">Satış #{register.id}</h3>
                        <p className="text-xs text-gray-500 mt-1">{formatDate(register.registerDate)}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => toggleExpand(register.id)}
                          className="text-xs text-blue-600 px-2 py-1"
                        >
                          {isExpanded ? 'Gizle' : 'Detay'}
                        </button>
                        <button
                          onClick={() => handleDelete(register.id)}
                          className="text-xs text-red-600 px-2 py-1"
                        >
                          Sil
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div>
                        <p className="text-xs text-gray-500">Fiyat</p>
                        <p className="text-sm font-semibold text-green-600">{formatCurrency(Number(register.price))}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Ödeme</p>
                        <p className="text-sm font-semibold">
                          {register.paymentType === 'Credit' ? 'Kart' : 'Nakit'}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Masa</p>
                        <p className="text-sm font-semibold">{register.table?.code || `ID: ${register.tableId}`}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Satış Yapan</p>
                        <p className="text-sm font-semibold">{register.soldByUser?.name || "-"}</p>
                      </div>
                    </div>
                    {photoCount > 0 && (
                      <div className="mb-3">
                        <p className="text-xs text-gray-500 mb-2">Fotoğraflar ({photoCount})</p>
                        <div className="flex -space-x-2">
                          {register.soldPhotos?.slice(0, 6).map((photo) => (
                            <img
                              key={photo.id}
                              src={getPhotoUrl(photo.filePath)}
                              alt={photo.fileName || `Photo ${photo.id}`}
                              className="w-10 h-10 rounded border-2 border-white object-cover"
                              onError={(e) => {
                                e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="%23999" stroke-width="2"%3E%3Crect x="3" y="3" width="18" height="18" rx="2" ry="2"%3E%3Ccircle cx="8.5" cy="8.5" r="1.5"%3E%3Cpath d="M21 15l-5-5L5 21"%3E%3C/svg%3E';
                              }}
                            />
                          ))}
                          {photoCount > 6 && (
                            <div className="w-10 h-10 rounded border-2 border-white bg-gray-100 flex items-center justify-center text-xs text-gray-600">
                              +{photoCount - 6}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Genişletilmiş Detaylar */}
                  {isExpanded && (
                    <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
                      {register.notes && (
                        <div className="mb-3">
                          <p className="text-xs font-medium text-gray-600 mb-1">Notlar:</p>
                          <p className="text-sm text-gray-700">{register.notes}</p>
                        </div>
                      )}
                      {photoCount > 0 && (
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-2">
                            Satılan Fotoğraflar ({photoCount})
                          </p>
                          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 xl:grid-cols-12 gap-2">
                            {register.soldPhotos?.map((photo) => (
                              <div
                                key={photo.id}
                                className="relative group cursor-pointer"
                                title={photo.fileName || `Photo ${photo.id}`}
                              >
                                <img
                                  src={getPhotoUrl(photo.filePath)}
                                  alt={photo.fileName || `Photo ${photo.id}`}
                                  className="w-full aspect-square object-cover rounded border border-gray-200 hover:border-blue-400 transition"
                                  onError={(e) => {
                                    e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="%23999" stroke-width="2"%3E%3Crect x="3" y="3" width="18" height="18" rx="2" ry="2"%3E%3Ccircle cx="8.5" cy="8.5" r="1.5"%3E%3Cpath d="M21 15l-5-5L5 21"%3E%3C/svg%3E';
                                  }}
                                />
                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition rounded flex items-center justify-center">
                                  <span className="text-white text-xs opacity-0 group-hover:opacity-100 transition truncate px-1">
                                    {photo.fileName || `#${photo.id}`}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
