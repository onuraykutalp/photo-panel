import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePhotoStore } from '../../store/usePhotoStore'

const API_URL = "http://localhost:4000"; // Sunucu adresinize göre değiştirin

const getPhotoUrl = (filePath: string) => {
  // Eğer filePath zaten tam bir http adresi ise aynen döndür
  if (/^https?:\/\//.test(filePath)) return filePath;
  // Başa API base url ekle: örn. /uploads/foo.jpg => http://localhost:4000/uploads/foo.jpg
  return `${API_URL}${filePath.startsWith("/") ? "" : "/"}${filePath}`;
};

// Bugünün tarihini YYYY-MM-DD formatında döndürür
const getTodayDateString = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Tarihi karşılaştırmak için yardımcı fonksiyon
const isSameDay = (date1: Date | string, date2: Date | string) => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
};

const PhotoList = () => {
  const photos = usePhotoStore(state => state.photos)
  const [filterDate, setFilterDate] = useState<string>(getTodayDateString())
  const navigate = useNavigate()

  // Fotoğrafın basılıp basılmadığını kontrol et
  const isPhotoPrinted = (photo: any) => {
    return photo.printedPhotos && photo.printedPhotos.length > 0
  }

  // Fotoğrafın satılıp satılmadığını kontrol et
  const isPhotoSold = (photo: any) => {
    return photo.isSold === true
  }

  // Tarihe göre filtreleme
  const filteredPhotos = useMemo(() => {
    if (!filterDate) return photos;
    
    return photos.filter(photo => {
      const photoDate = new Date(photo.createdAt);
      const filterDateObj = new Date(filterDate);
      return isSameDay(photoDate, filterDateObj);
    });
  }, [photos, filterDate])

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">Fotoğraf Listesi</h2>

      {/* Tarih Filtreleme */}
      <div className="mb-6 flex justify-center items-center gap-4">
        <label htmlFor="date-filter" className="text-gray-700 font-medium">
          Tarih Filtresi:
        </label>
        <input
          id="date-filter"
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        />
        {filterDate === getTodayDateString() && (
          <span className="text-sm text-gray-500">(Bugün)</span>
        )}
      </div>

      {filteredPhotos.length === 0 ? (
        <div className="text-center text-gray-500 text-lg">
          {photos.length === 0 
            ? "Hiç fotoğraf bulunamadı." 
            : `Seçilen tarihte (${filterDate}) fotoğraf bulunamadı.`}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredPhotos.map(photo => {
            const isPrinted = isPhotoPrinted(photo)
            const isSold = isPhotoSold(photo)
            return (
            <div
              key={photo.id}
              onClick={() => navigate(`/photos/${photo.id}`)}
              className={`bg-white rounded-2xl shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300 cursor-pointer ${
                isSold ? 'ring-4 ring-blue-500 border-2 border-blue-500' : 
                isPrinted ? 'ring-4 ring-green-500 border-2 border-green-500' : ''
              }`}
            >
              <img
                src={getPhotoUrl(photo.filePath)}
                alt={photo.fileName}
                className="w-full h-48 object-cover"
                onError={e => {
                  (e.target as HTMLImageElement).src = "https://via.placeholder.com/400x300?text=Fotoğraf+Bulunamadı";
                }}
              />
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-lg text-gray-800 truncate">{photo.fileName}</h3>
                  <div className="flex gap-1">
                    {isSold && (
                      <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full">
                        ✓ Satıldı
                      </span>
                    )}
                    {isPrinted && (
                      <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full">
                        ✓ Basıldı
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-gray-500 mt-1">Masa ID: {photo.tableId}</p>
                {photo.fileSize && (
                  <p className="text-gray-400 mt-1 text-sm">Boyut: {photo.fileSize} byte</p>
                )}
                {photo.mimeType && (
                  <p className="text-gray-400 mt-1 text-sm">MIME: {photo.mimeType}</p>
                )}
                {photo.width && photo.height && (
                  <p className="text-gray-400 mt-1 text-sm">Boyutlar: {photo.width}x{photo.height}px</p>
                )}
              </div>
            </div>
          )})}
        </div>
      )}
    </div>
  )
}

export default PhotoList
