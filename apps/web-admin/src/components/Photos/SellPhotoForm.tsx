import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { PaymentType } from '../../../../../packages/types/models'

interface SellPhotoFormProps {
  photoId: number
  tableId: number
  onSuccess: () => void
  onClose: () => void
}

const SellPhotoForm = ({ photoId, tableId, onSuccess, onClose }: SellPhotoFormProps) => {
  const [price, setPrice] = useState<string>('')
  const [paymentType, setPaymentType] = useState<PaymentType>('Cash')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      if (!price || isNaN(Number(price)) || Number(price) <= 0) {
        throw new Error('Lütfen geçerli bir fiyat girin')
      }

      const res = await fetch(`http://localhost:4000/api/photos/${photoId}/sell`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          price: Number(price),
          paymentType: paymentType,
          notes: notes || null,
        }),
      })

      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.error || 'Satış işlemi başarısız')
      }

      onSuccess()
      onClose()
    } catch (err: any) {
      setError(err.message || 'Satış işlemi sırasında hata oluştu')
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

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.18 } }}
        exit={{ opacity: 0, transition: { duration: 0.14 } }}
        onClick={onClose}
      >
        <motion.div
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="relative max-w-2xl w-[95vw] mx-auto p-6 bg-white rounded-2xl shadow-2xl"
          onClick={e => e.stopPropagation()}
        >
          <button
            className="absolute top-4 right-5 text-gray-400 hover:text-gray-700 text-2xl transition"
            aria-label="Kapat"
            onClick={onClose}
            type="button"
          >
            &times;
          </button>
          <h2 className="text-2xl font-semibold mb-6 text-gray-800 text-center">Fotoğrafı Sat</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-1">Fiyat (₺) *</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-1">Ödeme Yöntemi *</label>
                <select
                  value={paymentType}
                  onChange={(e) => setPaymentType(e.target.value as PaymentType)}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                >
                  <option value="Cash">Nakit</option>
                  <option value="Credit">Kart</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-gray-700 mb-1">Notlar (Opsiyonel)</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                  placeholder="Satış ile ilgili notlar..."
                />
              </div>
            </div>

            {price && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Toplam Tutar:</span>{' '}
                  <span className="text-lg font-bold text-blue-600">
                    {Number(price).toFixed(2)} ₺
                  </span>
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition disabled:opacity-50"
            >
              {loading ? 'Satılıyor...' : 'Fotoğrafı Sat'}
            </button>

            {error && (
              <div className="text-red-600 text-center text-sm">{error}</div>
            )}
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default SellPhotoForm

