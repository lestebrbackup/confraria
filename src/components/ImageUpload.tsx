import { useState } from 'react'
import { X, Upload } from 'lucide-react'

interface ImageUploadProps {
  src?: string | null
  onChange: (file: File | string | null) => void
  accept?: string
  maxWidth?: number
  maxHeight?: number
  quality?: number
  maxSizeMB?: number
}

export function ImageUpload({ src, onChange, accept = 'image/*', maxWidth = 800, maxHeight = 800, quality = 0.85, maxSizeMB = 5 }: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(src || null)

  const compressImage = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = (event) => {
        const img = new Image()
        img.src = event.target?.result as string
        img.onload = () => {
          const canvas = document.createElement('canvas')
          let width = img.width
          let height = img.height
          if (width > maxWidth) { height = Math.round((height * maxWidth) / width); width = maxWidth }
          if (height > maxHeight) { width = Math.round((width * maxHeight) / height); height = maxHeight }
          canvas.width = width
          canvas.height = height
          const ctx = canvas.getContext('2d')
          ctx?.drawImage(img, 0, 0, width, height)
          resolve(canvas.toDataURL('image/jpeg', quality))
        }
        img.onerror = reject
      }
      reader.onerror = reject
    })
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > maxSizeMB * 1024 * 1024) { alert(`Imagem muito grande. Máximo: ${maxSizeMB}MB`); return }
    onChange(file)
    const compressed = await compressImage(file)
    setPreview(compressed)
    e.target.value = ''
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {preview ? (
        <div className="relative group">
          <img src={preview} alt="Pré-visualização" className="w-32 h-32 rounded-2xl object-cover border-2 border-gold/30 shadow-md" />
          <button type="button" onClick={() => { setPreview(null); onChange(null) }} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">
            <span className="text-white">X</span>
          </button>
        </div>
      ) : (
        <div className="w-32 h-32 rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 flex items-center justify-center text-gray-400 hover:border-gold/50 hover:bg-gold/5 hover:text-gold transition-colors">
          <span className="text-2xl">+</span>
        </div>
      )}
      <label className="w-full cursor-pointer rounded-xl border-2 border-gold/30 bg-white p-4 text-center text-sm text-gold font-medium hover:bg-gold/5 hover:border-gold transition-colors">
        <input type="file" accept={accept} onChange={handleFileChange} className="sr-only" />
        {preview ? 'Trocar imagem' : 'Enviar logo do clube'}
      </label>
    </div>
  )
}