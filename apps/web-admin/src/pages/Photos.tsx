import { useEffect } from 'react'
import PhotoList from '../components/Photos/PhotoList'
import PhotoForm from '../components/Photos/PhotoForm'
import { usePhotoStore } from '../store/usePhotoStore'

const Photos = () => {
  const setPhotos = usePhotoStore(state => state.setPhotos)

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const res = await fetch('http://localhost:4000/api/photos', {
          method: 'GET',
          credentials: 'include', 
        })

        if (!res.ok) {
          console.error('Fotoğraflar yüklenemedi:', res.statusText)
          return
        }

        const photos = await res.json()
        setPhotos(photos)
      } catch (err) {
        console.error('Fotoğraflar yüklenirken hata oluştu:', err)
      }
    }

    fetchPhotos()
  }, [setPhotos])

  return (
    <>
      <PhotoForm />
      <PhotoList />
    </>
  )
}

export default Photos