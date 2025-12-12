import { useState, useEffect } from 'react'
import { useCashRegisterStore } from '../../store/useCashRegisterStore'
import { useAuthStore } from '../../store/authStore'
import { motion, AnimatePresence } from 'framer-motion'
import type { PaymentType, Photo } from '../../../../../packages/types/models'

const API_URL = "http://localhost:4000";

const getPhotoUrl = (filePath: string) => {
  if (/^https?:\/\//.test(filePath)) return filePath;
  return `${API_URL}${filePath.startsWith("/") ? "" : "/"}${filePath}`;
};

const CashRegisterForm = () => {
  const addCashRegister = useCashRegisterStore(state => state.addCashRegister)
  const user = useAuthStore(state => state.user)
  const [registerDate, setRegisterDate] = useState<string>('')
  const [tableId, setTableId] = useState<string>('')
  const [price, setPrice] = useState<string>('')
  const [paymentType, setPaymentType] = useState<PaymentType>('Cash')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [tables, setTables] = useState<Array<{ id: number; code: string }>>([])
  const [photos, setPhotos] = useState<Photo[]>([])
  const [selectedPhotoIds, setSelectedPhotoIds] = useState<number[]>([])
  const [loadingPhotos, setLoadingPhotos] = useState(false)

  // Client rolü kontrolü
  const canCreate = user && user.role !== 'CLIENT'

  useEffect(() => {
    const fetchTables = async () => {
      try {
        const res = await fetch(`${API_URL}/api/tables`, {
          credentials: 'include',
        })
        if (res.ok) {
          const data = await res.json()
          setTables(data)
        }
      } catch (err) {
        console.error('Error fetching tables:', err)
      }
    }
    fetchTables()
  }, [])

  // Masa seçildiğinde o masaya ait satılmamış fotoğrafları getir
  useEffect(() => {
    const fetchPhotos = async () => {
      if (!tableId) {
        setPhotos([])
        setSelectedPhotoIds([])
        return
      }

      setLoadingPhotos(true)
      try {
        const res = await fetch(`${API_URL}/api/photos`, {
          credentials: 'include',
        })
        if (res.ok) {
          const allPhotos = await res.json()
          // Seçilen masaya ait ve satılmamış fotoğrafları filtrele
          const filteredPhotos = allPhotos.filter(
            (photo: Photo & { table?: { id: number } }) => 
              photo.tableId === Number(tableId) && !photo.isSold
          )
          setPhotos(filteredPhotos)
          setSelectedPhotoIds([]) // Masa değiştiğinde seçimleri temizle
        }
      } catch (err) {
        console.error('Error fetching photos:', err)
      } finally {
        setLoadingPhotos(false)
      }
    }
    fetchPhotos()
  }, [tableId])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    try {
      if (!tableId || !price) {
        throw new Error('Masa ve fiyat zorunludur')
      }

      await addCashRegister({
        registerDate: registerDate || undefined,
        tableId: Number(tableId),
        price: Number(price),
        paymentType: paymentType,
        notes: notes || null,
        photoIds: selectedPhotoIds.length > 0 ? selectedPhotoIds : undefined,
      })

      setSuccess(true)
      // Formu temizle
      setRegisterDate('')
      setTableId('')
      setPrice('')
      setPaymentType('Cash')
      setNotes('')
      setSelectedPhotoIds([])
      setPhotos([])

      // Modal'ı otomatik kapatmak için
      setTimeout(() => {
        setModalOpen(false)
        setSuccess(false)
      }, 1500)
    } catch (err: any) {
      setError(err.message || 'Bir hata oluştu.')
    } finally {
      setLoading(false)
    }
  }

  // Modal animasyon varyantları
  const modalVariants = {
    hidden: { opacity: 0, y: "-30%", scale: 0.96 },
    visible: { opacity: 1, y: "0%", scale: 1, transition: { duration: 0.27 } },
    exit: { opacity: 0, y: "10%", scale: 0.96, transition: { duration: 0.17 } }
  }

  if (!canCreate) {
    return null // Client rolünde form gösterilmez
  }

  return (
    <>
      <div className="flex justify-center mt-8">
        <button
          onClick={() => setModalOpen(true)}
          className="px-7 py-3 bg-green-600 text-white font-semibold rounded-full shadow-md hover:bg-green-700 transition"
        >
          Manuel Satış Kaydı Ekle
        </button>
      </div>
      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.18 } }}
            exit={{ opacity: 0, transition: { duration: 0.14 } }}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="relative max-w-3xl w-[95vw] mx-auto p-6 bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-5 text-gray-400 hover:text-gray-700 text-2xl transition"
                aria-label="Kapat"
                onClick={() => {
                  setModalOpen(false)
                  setTimeout(() => {
                    setError(null)
                    setSuccess(false)
                    setTableId('')
                    setSelectedPhotoIds([])
                    setPhotos([])
                  }, 200)
                }}
                type="button"
              >
                &times;
              </button>
              <h2 className="text-2xl font-semibold mb-6 text-gray-800 text-center">Manuel Satış Kaydı</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-1">Tarih (Opsiyonel)</label>
                    <input
                      type="date"
                      value={registerDate}
                      onChange={e => setRegisterDate(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                    />
                    <p className="text-xs text-gray-500 mt-1">Boş bırakılırsa bugünün tarihi kullanılır</p>
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-1">Masa *</label>
                    <select
                      value={tableId}
                      onChange={e => setTableId(e.target.value)}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                    >
                      <option value="">Masa Seçin</option>
                      {tables.map((table) => (
                        <option key={table.id} value={table.id}>
                          {table.code}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-1">Fiyat (₺) *</label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={price}
                      onChange={e => setPrice(e.target.value)}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-1">Ödeme Tipi *</label>
                    <select
                      value={paymentType}
                      onChange={e => setPaymentType(e.target.value as PaymentType)}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                    >
                      <option value="Cash">Nakit</option>
                      <option value="Credit">Kart</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-gray-700 mb-1">Satılacak Fotoğraflar (Opsiyonel)</label>
                    {!tableId ? (
                      <p className="text-sm text-gray-500 py-2">Önce bir masa seçin</p>
                    ) : loadingPhotos ? (
                      <p className="text-sm text-gray-500 py-2">Fotoğraflar yükleniyor...</p>
                    ) : photos.length === 0 ? (
                      <p className="text-sm text-gray-500 py-2">Bu masada satılmamış fotoğraf bulunamadı</p>
                    ) : (
                      <div className="max-h-64 overflow-y-auto border border-gray-300 rounded-lg p-3 space-y-2">
                        {photos.map((photo) => (
                          <label
                            key={photo.id}
                            className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-3 rounded border border-transparent hover:border-green-300 transition"
                          >
                            <input
                              type="checkbox"
                              checked={selectedPhotoIds.includes(photo.id)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedPhotoIds([...selectedPhotoIds, photo.id])
                                } else {
                                  setSelectedPhotoIds(selectedPhotoIds.filter(id => id !== photo.id))
                                }
                              }}
                              className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500 flex-shrink-0"
                            />
                            <div className="flex-shrink-0">
                              <img
                                src={getPhotoUrl(photo.filePath)}
                                alt={photo.fileName || `Fotoğraf #${photo.id}`}
                                className="w-16 h-16 object-cover rounded border border-gray-200"
                                onError={(e) => {
                                  // Hata durumunda placeholder göster
                                  e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="%23999" stroke-width="2"%3E%3Crect x="3" y="3" width="18" height="18" rx="2" ry="2"%3E%3Ccircle cx="8.5" cy="8.5" r="1.5"%3E%3Cpath d="M21 15l-5-5L5 21"%3E%3C/svg%3E'
                                }}
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-gray-900 truncate">
                                {photo.fileName || `Fotoğraf #${photo.id}`}
                              </p>
                              <p className="text-xs text-gray-500 truncate">
                                {photo.filePath.split('/').pop() || photo.filePath}
                              </p>
                            </div>
                          </label>
                        ))}
                      </div>
                    )}
                    {selectedPhotoIds.length > 0 && (
                      <p className="text-xs text-green-600 mt-1">
                        {selectedPhotoIds.length} fotoğraf seçildi
                      </p>
                    )}
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-gray-700 mb-1">Notlar (Opsiyonel)</label>
                    <textarea
                      value={notes}
                      onChange={e => setNotes(e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                      placeholder="Satış ile ilgili notlar..."
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition disabled:opacity-50"
                >
                  {loading ? 'Ekleniyor...' : 'Satış Kaydı Ekle'}
                </button>

                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="text-red-600 text-center mt-2"
                    >
                      {error}
                    </motion.div>
                  )}
                  {success && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="text-green-600 text-center mt-2"
                    >
                      Satış kaydı başarıyla eklendi!
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default CashRegisterForm
