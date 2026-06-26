import { createFileRoute } from '@tanstack/react-router'
import { useState, useRef } from 'react'
import { Camera, Mail, Phone, Instagram, ChevronDown } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: VishalPhotoStudio,
})

interface GalleryPhoto {
  id: string
  src: string
  name: string
}

function VishalPhotoStudio() {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([])
  const uploadRef = useRef<HTMLInputElement>(null)

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files
    if (!files) return

    for (const file of files) {
      const reader = new FileReader()
      reader.onload = (ev) => {
        const src = ev.target?.result as string
        setPhotos((prev) => [
          ...prev,
          { id: `${file.name}-${Date.now()}`, src, name: file.name },
        ])
      }
      reader.readAsDataURL(file)
    }
    // Reset input so same files can be re-uploaded
    e.target.value = ''
  }

  return (
    <div className="min-h-screen bg-[#0b1220] text-white font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#111827]/95 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-lg">
            <Camera size={22} className="text-blue-400" />
            <span>Vishal Photo Studio</span>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <a href="#home" className="hover:text-blue-400 transition-colors">Home</a>
            <a href="#gallery" className="hover:text-blue-400 transition-colors">Gallery</a>
            <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
            <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="relative flex flex-col items-center justify-center text-center px-4 py-28 min-h-[88vh]">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/30 via-transparent to-slate-900/40 pointer-events-none" />

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 text-blue-300 text-sm mb-6">
            <Camera size={14} />
            <span>Professional Photography</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
            📸 Welcome To My
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Portfolio
            </span>
          </h1>

          <p className="text-white/70 text-lg mb-8">
            Meri photos aur moments — capturing life's beautiful stories
          </p>

          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 transition-colors text-white font-medium px-6 py-3 rounded-full shadow-lg shadow-blue-500/20"
            >
              <Phone size={16} />
              Contact Me
            </a>
            <a
              href="#gallery"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 transition-colors text-white font-medium px-6 py-3 rounded-full border border-white/10"
            >
              View Gallery
              <ChevronDown size={16} />
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <a href="#gallery" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 hover:text-white/60 transition-colors animate-bounce">
          <ChevronDown size={24} />
        </a>
      </section>

      {/* Gallery */}
      <section id="gallery" className="px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-2">Photo Gallery</h2>
            <p className="text-white/50 text-sm">Upload your photos to showcase them here</p>
          </div>

          {/* Upload */}
          <div className="flex justify-center mb-10">
            <button
              onClick={() => uploadRef.current?.click()}
              className="inline-flex items-center gap-2 bg-[#1e293b] hover:bg-[#273449] border border-white/10 hover:border-blue-500/40 transition-all text-white px-6 py-3 rounded-xl cursor-pointer"
            >
              <Camera size={18} className="text-blue-400" />
              Upload Photos
            </button>
            <input
              ref={uploadRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleUpload}
              className="hidden"
            />
          </div>

          {/* Gallery grid */}
          {photos.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  className="bg-[#1e293b] rounded-2xl overflow-hidden group relative shadow-lg hover:shadow-blue-500/10 transition-shadow"
                >
                  <img
                    src={photo.src}
                    alt={photo.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                    <span className="text-xs text-white/70 truncate">{photo.name}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              onClick={() => uploadRef.current?.click()}
              className="border-2 border-dashed border-white/10 hover:border-blue-500/30 rounded-2xl p-16 text-center cursor-pointer transition-colors group"
            >
              <Camera size={40} className="mx-auto mb-3 text-white/20 group-hover:text-blue-400/50 transition-colors" />
              <p className="text-white/30 group-hover:text-white/50 transition-colors">
                Click to upload photos
              </p>
            </div>
          )}
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About Me</h2>
          <div className="bg-[#1e293b] rounded-2xl p-8 border border-white/5">
            <div className="w-20 h-20 bg-blue-600/20 border border-blue-500/30 rounded-full flex items-center justify-center mx-auto mb-5">
              <Camera size={32} className="text-blue-400" />
            </div>
            <p className="text-white/75 leading-relaxed text-lg">
              Namaste! Ye meri personal website hai jahan main apni photos share
              karta hu. Main ek passionate photographer hun jo life ke khoobsurat
              moments ko capture karna pasand karta hun.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contact</h2>
          <div className="bg-[#1e293b] rounded-2xl p-8 border border-white/5 space-y-4">
            <a
              href="mailto:yourmail@gmail.com"
              className="flex items-center gap-3 justify-center text-white/70 hover:text-white transition-colors group"
            >
              <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-full flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                <Mail size={18} className="text-blue-400" />
              </div>
              <span>yourmail@gmail.com</span>
            </a>
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 justify-center text-white/70 hover:text-white transition-colors group"
            >
              <div className="w-10 h-10 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center group-hover:bg-green-500/20 transition-colors">
                <Phone size={18} className="text-green-400" />
              </div>
              <span>WhatsApp: +91XXXXXXXXXX</span>
            </a>
            <a
              href="#"
              className="flex items-center gap-3 justify-center text-white/70 hover:text-white transition-colors group"
            >
              <div className="w-10 h-10 bg-pink-500/10 border border-pink-500/20 rounded-full flex items-center justify-center group-hover:bg-pink-500/20 transition-colors">
                <Instagram size={18} className="text-pink-400" />
              </div>
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-white/40 text-sm border-t border-white/5">
        <p>© 2026 Vishal Photo Studio · All rights reserved</p>
      </footer>
    </div>
  )
}
