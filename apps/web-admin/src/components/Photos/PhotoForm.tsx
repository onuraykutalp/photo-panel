import React, { useState } from 'react'
import { usePhotoStore } from '../../store/usePhotoStore'
import { motion, AnimatePresence } from 'framer-motion'

const PhotoForm = () => {
  const addPhoto = usePhotoStore(state => state.addPhoto)
  const [file, setFile] = useState<File | null>(null)
  const [tableId, setTableId] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  // Önizleme için geçici url
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileObj = e.target.files && e.target.files[0];
    setFile(fileObj || null)
    setError(null)
    setSuccess(false)
    if (fileObj) {
      setPreviewUrl(URL.createObjectURL(fileObj))
    } else {
      setPreviewUrl(null)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)
    try {
      if (!file || !tableId) {
        setError('Fotoğraf ve masa ID zorunludur.')
        setLoading(false)
        return
      }

      const formData = new FormData()
      formData.append('photo', file)
      formData.append('tableId', tableId)

      const res = await fetch('http://localhost:4000/api/photos/upload', {
        method: 'POST',
        credentials: 'include', // Cookie gönderilsin
        body: formData,
      })

      if (!res.ok) {
        let message = 'Bir hata oluştu.'
        try {
          const result = await res.json()
          message = result.error || message
        } catch (_) {}
        throw new Error(message)
      }

      const photo = await res.json()
      addPhoto(photo)
      setSuccess(true)

      // Formu temizle
      setFile(null)
      setTableId('')
      setPreviewUrl(null)

      // Otomatik modal kapatmak için açabilirsiniz:
      // setTimeout(() => setModalOpen(false), 1200)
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

  return (
    <>
      <div className="flex justify-center mt-8">
        <button
          onClick={() => setModalOpen(true)}
          className="px-7 py-3 bg-blue-600 text-white font-semibold rounded-full shadow-md hover:bg-blue-700 transition"
        >
          Fotoğraf Ekle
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
              className="relative max-w-3xl w-[95vw] mx-auto p-6 bg-white rounded-2xl shadow-2xl"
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
                  }, 200)
                }}
                type="button"
              >
                &times;
              </button>
              <h2 className="text-2xl font-semibold mb-6 text-gray-800 text-center">Fotoğraf Yükle</h2>
              <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-700 mb-1">Masa ID *</label>
                    <input
                      type="number"
                      value={tableId}
                      required
                      min={1}
                      onChange={e => setTableId(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-gray-700 mb-1">Fotoğraf Dosyası *</label>
                    <input
                      type="file"
                      accept="image/*"
                      required
                      onChange={handleFileChange}
                      className="w-full text-gray-700"
                    />
                  </div>
                  {previewUrl && (
                    <div className="md:col-span-2 flex justify-center mt-3">
                      <img
                        src={previewUrl}
                        alt="Önizleme"
                        className="max-h-48 rounded-lg shadow border"
                      />
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition disabled:opacity-50"
                >
                  {loading ? 'Yükleniyor...' : 'Fotoğrafı Yükle'}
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
                      Fotoğraf başarıyla yüklendi!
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

export default PhotoForm
