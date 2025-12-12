import { useEffect, useState } from "react";
import { usePrintedPhotosStore } from "../../store/usePrintedPhotosStore";
import { useAuthStore } from "../../store/authStore";
import SellPhotoForm from "../Photos/SellPhotoForm";
import type { PrintedPhoto } from "../../../../../packages/types/models";

const API_URL = "http://localhost:4000";

// Fotoğraf ilişkisi opsiyonel ise PrintedPhotoWithPhoto
type PrintedPhotoWithPhoto = PrintedPhoto & {
  photo?: {
    id: number;
    fileName?: string | null;
    filePath?: string | null;
    createdAt?: string | null;
  };
  table?: {
    id: number;
    code: string;
    description?: string | null;
  };
};

function getPhotoUrl(filePath?: string | null) {
  if (!filePath) return "";
  if (/^https?:\/\//.test(filePath)) return filePath;
  return `${API_URL}${filePath.startsWith("/") ? "" : "/"}${filePath}`;
}

export default function PrintedPhotoList() {
  const printedPhotos = usePrintedPhotosStore((state) => state.printedPhotos) as PrintedPhotoWithPhoto[];
  const fetchPrintedPhotos = usePrintedPhotosStore((state) => state.fetchPrintedPhotos);
  const user = useAuthStore(state => state.user);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterDate, setFilterDate] = useState<string>("");
  const [search, setSearch] = useState("");
  const [sellModalOpen, setSellModalOpen] = useState(false);
  const [selectedPrintedPhoto, setSelectedPrintedPhoto] = useState<number | null>(null);
  
  // Client hariç tüm roller satış yapabilir
  const canSell = user && user.role !== 'CLIENT';

  // Varsayılan olarak tarih filtresi boş olsun (tüm kayıtlar görünsün)
  // Kullanıcı isterse bugünün tarihini seçebilir

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        await fetchPrintedPhotos();
        setError(null);
      } catch (err: any) {
        console.error('Error fetching printed photos:', err);
        setError(err.message || "Baskı fotoğrafları yüklenemedi");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    // eslint-disable-next-line
  }, []);

  // Cardlist'te göstereceğimiz şekilde filtre
  const filteredPhotos = printedPhotos.filter((printed) => {
    // Tarih - printedAt kullan (Date objesi veya string olabilir)
    let datePart = "";
    if (printed.printedAt) {
      const printedAtDate = typeof printed.printedAt === "string" 
        ? new Date(printed.printedAt) 
        : printed.printedAt;
      if (!isNaN(printedAtDate.getTime())) {
        const year = printedAtDate.getFullYear();
        const month = String(printedAtDate.getMonth() + 1).padStart(2, "0");
        const day = String(printedAtDate.getDate()).padStart(2, "0");
        datePart = `${year}-${month}-${day}`;
      }
    }
    const matchesDate = filterDate ? datePart === filterDate : true;
    const matchesSearch =
      search === "" ||
      printed.photo?.fileName?.toLowerCase().includes(search.toLowerCase()) ||
      printed.photo?.id?.toString().includes(search) ||
      printed.table?.code?.toLowerCase().includes(search.toLowerCase()) ||
      printed.tableId?.toString().includes(search);

    return matchesDate && matchesSearch;
  });

  // Debug: Store'daki veriyi kontrol et
  useEffect(() => {
    console.log('Printed photos in store:', printedPhotos);
    console.log('Filtered photos count:', filteredPhotos.length);
    console.log('Total photos:', printedPhotos.length);
    console.log('Filter date:', filterDate || 'Tüm tarihler');
  }, [printedPhotos, filteredPhotos, filterDate]);

  function handleDateChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFilterDate(e.target.value);
  }

  function handleSearchChange(e: React.ChangeEvent<HTMLInputElement>) {
    setSearch(e.target.value);
  }

  const handleSellClick = (printedPhotoId: number) => {
    setSelectedPrintedPhoto(printedPhotoId);
    setSellModalOpen(true);
  };

  const handleSellSuccess = async () => {
    await fetchPrintedPhotos();
    setSellModalOpen(false);
    setSelectedPrintedPhoto(null);
  };

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Baskı Fotoğraf Kartları</h1>
      <div className="flex flex-col md:flex-row gap-2 md:gap-4 items-center mb-4">
        <input
          type="date"
          className="border rounded px-2 py-1"
          value={filterDate}
          onChange={handleDateChange}
        />
        <input
          type="text"
          placeholder="Fotoğraf adı, ID veya masa kodu ara..."
          className="border rounded px-2 py-1"
          value={search}
          onChange={handleSearchChange}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          onClick={() => fetchPrintedPhotos()}
        >
          Yenile
        </button>
      </div>
      {loading ? (
        <div className="flex items-center justify-center my-12 text-gray-500 text-lg">Yükleniyor...</div>
      ) : error ? (
        <div className="text-red-500 my-6">{error}</div>
      ) : filteredPhotos.length === 0 ? (
        <div className="text-gray-500 my-6">
          {printedPhotos.length === 0 
            ? "Hiç baskı fotoğrafı bulunamadı." 
            : `Kriterlere uygun baskı fotoğrafı bulunamadı. (Toplam: ${printedPhotos.length}, Filtre: ${filterDate || "Yok"})`}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 xl:grid-cols-7 gap-4"
          >
            {filteredPhotos.map((printed) => {
              const isSold = printed.isSold || false;
              return (
              <div
                key={printed.id}
                className={`bg-white rounded-lg shadow border flex flex-col items-center p-3 ${
                  isSold ? 'ring-2 ring-blue-500 border-blue-500' : ''
                }`}
              >
                <div className="w-full flex justify-center mb-2">
                  {printed.photo?.filePath ? (
                    <img
                      src={getPhotoUrl(printed.photo?.filePath)}
                      alt={printed.photo?.fileName || "Önizleme"}
                      className="w-28 h-28 object-cover rounded-md"
                    />
                  ) : (
                    <div className="w-28 h-28 flex items-center justify-center bg-gray-100 text-gray-400 rounded-md text-xs">
                      Yok
                    </div>
                  )}
                </div>
                <div className="w-full flex flex-col gap-1">
                  <div className="text-xs text-gray-500">Baskı ID: <span className="font-bold">{printed.id}</span></div>
                  <div className="text-xs text-gray-500">Fotoğraf ID: <span className="font-mono">{printed.photo?.id ?? "-"}</span></div>
                  <div className="truncate text-sm font-semibold">{printed.photo?.fileName ?? "-"}</div>
                  <div className="text-xs">
                    <span className="font-medium">Masa:</span> {printed.table?.code ?? `ID: ${printed.tableId}`}
                  </div>
                  <div className="text-xs">
                    <span className="font-medium">Adet:</span> {printed.quantity}
                  </div>
                  {isSold && (
                    <div className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded mt-1">
                      ✓ Satıldı
                      {printed.totalPrice && ` - ${printed.totalPrice.toFixed(2)} ₺`}
                    </div>
                  )}
                  <div className="text-xs">
                    <span className="font-medium">Not:</span> {printed.notes || "-"}
                  </div>
                  <div className="text-xs text-gray-600">
                    {printed.printedAt
                      ? new Date(printed.printedAt).toLocaleString('tr-TR').slice(0, 16)
                      : "-"}
                  </div>
                  {canSell && !isSold && (
                    <button
                      onClick={() => handleSellClick(printed.id)}
                      className="mt-2 w-full py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition"
                    >
                      Sat
                    </button>
                  )}
                </div>
              </div>
            )})}
          </div>
        </div>
      )}

      {/* Satış Modal */}
      {/* Note: PrintedPhoto sales not yet implemented in new structure */}
      {sellModalOpen && selectedPrintedPhoto && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40">
          <div className="bg-white p-6 rounded-lg">
            <p className="text-red-600">PrintedPhoto satışı henüz yeni yapıya uyarlanmadı.</p>
            <button
              onClick={() => {
                setSellModalOpen(false);
                setSelectedPrintedPhoto(null);
              }}
              className="mt-4 px-4 py-2 bg-gray-600 text-white rounded"
            >
              Kapat
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
