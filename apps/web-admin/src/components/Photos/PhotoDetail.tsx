import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { usePhotoStore } from '../../store/usePhotoStore'
import { usePrintedPhotosStore } from '../../store/usePrintedPhotosStore'
import { useAuthStore } from '../../store/authStore'
import SellPhotoForm from './SellPhotoForm'
import type { PhotoWithRelations } from '../../../../../packages/types/models'

const API_URL = "http://localhost:4000";

const getPhotoUrl = (filePath: string) => {
  if (/^https?:\/\//.test(filePath)) return filePath;
  return `${API_URL}${filePath.startsWith("/") ? "" : "/"}${filePath}`;
};

const PhotoDetail = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [photo, setPhoto] = useState<PhotoWithRelations | null>(null)
  const [loading, setLoading] = useState(true)
  const [printing, setPrinting] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [notes, setNotes] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [sellModalOpen, setSellModalOpen] = useState(false)
  const addPrintedPhoto = usePrintedPhotosStore(state => state.addPrintedPhoto)
  const user = useAuthStore(state => state.user)
  
  // Client hariç tüm roller satış yapabilir
  const canSell = user && user.role !== 'CLIENT'

  useEffect(() => {
    const fetchPhoto = async () => {
      try {
        const res = await fetch(`http://localhost:4000/api/photos/${id}`, {
          method: 'GET',
          credentials: 'include',
        })

        if (!res.ok) {
          throw new Error('Fotoğraf bulunamadı')
        }

        const photoData = await res.json()
        setPhoto(photoData)
      } catch (err: any) {
        setError(err.message || 'Fotoğraf yüklenirken hata oluştu')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchPhoto()
    }
  }, [id])

  const handlePrint = async () => {
    if (!photo) return

    setPrinting(true)
    setError(null)
    setSuccess(false)

    try {
      // Zustand store üzerinden baskı işlemini yap
      await addPrintedPhoto(photo.id, quantity, notes || null)
      
      // Photo'yu güncelle - printedPhotos listesini yeniden yükle
      const updatedRes = await fetch(`http://localhost:4000/api/photos/${photo.id}`, {
        method: 'GET',
        credentials: 'include',
      })
      
      if (updatedRes.ok) {
        const updatedPhoto = await updatedRes.json()
        setPhoto(updatedPhoto)
        // Photo store'u da güncelle
        usePhotoStore.getState().updatePhoto(updatedPhoto)
      }

      setSuccess(true)
      setNotes('')
      setQuantity(1)
      
      // Başarı mesajını 2 saniye sonra kaldır
      setTimeout(() => setSuccess(false), 2000)
    } catch (err: any) {
      setError(err.message || 'Baskı işlemi sırasında hata oluştu')
    } finally {
      setPrinting(false)
    }
  }

  const isPrinted = photo?.printedPhotos && photo.printedPhotos.length > 0
  const isSold = photo?.isSold || false

  const handleSellSuccess = async () => {
    // Photo'yu yeniden yükle
    if (id) {
      const res = await fetch(`http://localhost:4000/api/photos/${id}`, {
        method: 'GET',
        credentials: 'include',
      })
      if (res.ok) {
        const updatedPhoto = await res.json()
        setPhoto(updatedPhoto)
        usePhotoStore.getState().updatePhoto(updatedPhoto)
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500 text-lg">Yükleniyor...</div>
      </div>
    )
  }

  if (error && !photo) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-lg mb-4">{error}</div>
          <button
            onClick={() => navigate('/photos')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Fotoğraf Listesine Dön
          </button>
        </div>
      </div>
    )
  }

  if (!photo) {
    return null
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <button
        onClick={() => navigate('/photos')}
        className="mb-6 text-blue-600 hover:text-blue-800 font-medium"
      >
        ← Fotoğraf Listesine Dön
      </button>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          {/* Fotoğraf */}
          <div>
            <img
              src={getPhotoUrl(photo.filePath)}
              alt={photo.fileName}
              className="w-full h-auto rounded-lg shadow-md"
              onError={e => {
                (e.target as HTMLImageElement).src = "https://via.placeholder.com/400x300?text=Fotoğraf+Bulunamadı";
              }}
            />
          </div>

          {/* Detaylar */}
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">{photo.fileName}</h2>
              
              <div className="space-y-2 text-gray-700">
                <p><span className="font-semibold">Masa ID:</span> {photo.tableId}</p>
                {photo.table && (
                  <p><span className="font-semibold">Masa Kodu:</span> {photo.table.code}</p>
                )}
                {photo.fileSize && (
                  <p><span className="font-semibold">Dosya Boyutu:</span> {photo.fileSize} byte</p>
                )}
                {photo.mimeType && (
                  <p><span className="font-semibold">MIME Tipi:</span> {photo.mimeType}</p>
                )}
                {photo.width && photo.height && (
                  <p><span className="font-semibold">Boyutlar:</span> {photo.width}x{photo.height}px</p>
                )}
                <p><span className="font-semibold">Oluşturulma Tarihi:</span> {new Date(photo.createdAt).toLocaleString('tr-TR')}</p>
              </div>
            </div>

            {/* Satış Durumu */}
            {isSold && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-blue-800 font-semibold mb-2">✓ Bu fotoğraf satılmış</p>
                <div className="text-sm text-blue-700">
                  {photo.soldAt && (
                    <p><span className="font-semibold">Satış Tarihi:</span> {new Date(photo.soldAt).toLocaleString('tr-TR')}</p>
                  )}
                  {photo.soldBy && (
                    <p><span className="font-semibold">Satış Yapan ID:</span> {photo.soldBy}</p>
                  )}
                  {photo.salesman && (
                    <p><span className="font-semibold">Satış Yapan:</span> {photo.salesman.name || photo.salesman.username || '-'}</p>
                  )}
                  {photo.unitPrice && (
                    <p><span className="font-semibold">Birim Fiyat:</span> {photo.unitPrice.toFixed(2)} ₺</p>
                  )}
                  {photo.totalPrice && (
                    <p><span className="font-semibold">Toplam Fiyat:</span> {photo.totalPrice.toFixed(2)} ₺</p>
                  )}
                  {photo.soldQuantity && (
                    <p><span className="font-semibold">Satış Adedi:</span> {photo.soldQuantity}</p>
                  )}
                  {photo.soldNotes && (
                    <p><span className="font-semibold">Notlar:</span> {photo.soldNotes}</p>
                  )}
                </div>
              </div>
            )}

            {/* Baskı Durumu */}
            {isPrinted && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-green-800 font-semibold mb-2">✓ Bu fotoğraf bastırılmış</p>
                <div className="text-sm text-green-700">
                  <p>Toplam Baskı Sayısı: {photo.printedPhotos?.length || 0}</p>
                  {photo.printedPhotos && photo.printedPhotos.length > 0 && (
                    <div className="mt-2">
                      <p className="font-semibold">Baskı Geçmişi:</p>
                      <ul className="list-disc list-inside mt-1">
                        {photo.printedPhotos.map((printed, idx) => (
                          <li key={idx}>
                            {new Date(printed.printedAt).toLocaleString('tr-TR')} - 
                            Adet: {printed.quantity}
                            {printed.notes && ` - Not: ${printed.notes}`}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Satış Formu */}
            {canSell && !isSold && (
              <div className="border-t pt-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Fotoğrafı Sat</h3>
                <button
                  onClick={() => setSellModalOpen(true)}
                  className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
                >
                  Fotoğrafı Sat
                </button>
              </div>
            )}

            {/* Baskı Formu */}
            <div className="border-t pt-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Fotoğrafı Bastır</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-1">Adet *</label>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-1">Notlar (Opsiyonel)</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Baskı ile ilgili notlar..."
                  />
                </div>

                <button
                  onClick={handlePrint}
                  disabled={printing}
                  className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {printing ? 'Bastırılıyor...' : 'Fotoğrafı Bastır'}
                </button>

                {error && (
                  <div className="text-red-600 text-sm">{error}</div>
                )}

                {success && (
                  <div className="text-green-600 text-sm">✓ Fotoğraf başarıyla bastırıldı!</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Satış Modal */}
      {sellModalOpen && (
        <SellPhotoForm
          photoId={photo.id}
          tableId={photo.tableId}
          onSuccess={handleSellSuccess}
          onClose={() => setSellModalOpen(false)}
        />
      )}
    </div>
  )
}

export default PhotoDetail

