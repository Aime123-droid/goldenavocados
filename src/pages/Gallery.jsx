import { useState } from 'react'
import { Image as ImageIcon, Video, X, Youtube, ArrowRight } from 'lucide-react'

const videos = [
  {
    id: 1,
    title: 'Avocado Farm Tour & Sustainable Agriculture',
    thumbnail: 'https://img.youtube.com/vi/QXPqBkSbtkE/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/QXPqBkSbtkE'
  },
  {
    id: 2,
    title: 'Golden Grove Avocado Farm - Our Story',
    thumbnail: 'https://img.youtube.com/vi/EfymA4nn4Ck/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/EfymA4nn4Ck'
  },
  {
    id: 3,
    title: 'Premium Avocado Harvesting Process',
    thumbnail: 'https://img.youtube.com/vi/P4WlBmOSTuc/maxresdefault.jpg',
    embedUrl: 'https://www.youtube.com/embed/P4WlBmOSTuc'
  },
]

const photos = [
  // Farm Scenes
  {
    id: 1,
    category: 'Farm Scenes',
    src: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&h=600&fit=crop',
    alt: 'Avocado plantation overview'
  },
  {
    id: 2,
    category: 'Farm Scenes',
    src: 'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=800&h=600&fit=crop',
    alt: 'Avocado trees'
  },
  {
    id: 3,
    category: 'Farm Scenes',
    src: 'https://images.unsplash.com/photo-1518164147695-36c13dd568f7?w=800&h=600&fit=crop',
    alt: 'Green avocado grove'
  },
  // Harvest
  {
    id: 4,
    category: 'Harvest',
    src: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=800&h=600&fit=crop',
    alt: 'Fresh avocados harvest'
  },
  {
    id: 5,
    category: 'Harvest',
    src: 'https://images.unsplash.com/photo-1601039641847-7857b994d704?w=800&h=600&fit=crop',
    alt: 'Avocado picking'
  },
  {
    id: 6,
    category: 'Harvest',
    src: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=800&h=600&fit=crop',
    alt: 'Fresh produce'
  },
  // Team at Work
  {
    id: 7,
    category: 'Team at Work',
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
    alt: 'Farm workers'
  },
  {
    id: 8,
    category: 'Team at Work',
    src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&h=600&fit=crop',
    alt: 'Team in field'
  },
  {
    id: 9,
    category: 'Team at Work',
    src: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=600&fit=crop',
    alt: 'Agricultural expert'
  },
  // Products
  {
    id: 10,
    category: 'Products',
    src: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=800&h=600&fit=crop',
    alt: 'Premium avocados'
  },
  {
    id: 11,
    category: 'Products',
    src: 'https://images.unsplash.com/photo-1601039641847-7857b994d704?w=800&h=600&fit=crop',
    alt: 'Organic produce'
  },
  {
    id: 12,
    category: 'Products',
    src: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=800&h=600&fit=crop',
    alt: 'Fresh avocados'
  },
]

const categories = ['All', 'Farm Scenes', 'Harvest', 'Team at Work', 'Products']

function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [lightboxImage, setLightboxImage] = useState(null)

  const filteredPhotos = activeCategory === 'All' 
    ? photos 
    : photos.filter(photo => photo.category === activeCategory)

  return (
    <div>
      {/* Page Header */}
      <section className="relative py-32 bg-green-900">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=1920&h=600&fit=crop"
            alt="Avocados"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Gallery & Media
          </h1>
          <p className="text-xl text-green-100 max-w-2xl">
            Explore our farm through videos and photos showcasing sustainable avocado farming
          </p>
        </div>
      </section>

      {/* YouTube Videos Section - Modern & Responsive */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-red-100 text-red-600 px-4 py-2 rounded-full mb-4">
              <Youtube size={18} />
              <span className="font-medium">YouTube Channel</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Latest YouTube Videos
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Watch our latest videos about sustainable farming, farm tours, and agricultural practices
            </p>
          </div>

          {/* Videos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video) => (
              <div
                key={video.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
                onClick={() => setSelectedVideo(video)}
              >
                {/* Video Thumbnail */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/95 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-lg">
                      <svg className="w-8 h-8 text-red-600 ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>
                  {/* Duration Badge (optional) */}
                  <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs px-2 py-1 rounded">
                    ▶ Play
                  </div>
                </div>
                
                {/* Video Info */}
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 group-hover:text-green-600 transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-gray-500 text-sm mt-2 flex items-center gap-1">
                    <Youtube size={14} className="text-red-500" />
                    Click to watch on site
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* View More Button */}
          <div className="text-center mt-12">
            <a
              href="https://www.youtube.com/channel/UCoI_cEOAYwckEJ9ZfppA3MA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl"
            >
              <Youtube size={20} />
              View More on YouTube
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full mb-4">
              <ImageIcon size={18} />
              <span className="font-medium">Photo Gallery</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">
              Our Farm Gallery
            </h2>
            <p className="text-lg text-green-700 max-w-2xl mx-auto">
              Browse through our collection of photos showcasing our farm, team, and products
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full font-medium transition-all ${
                  activeCategory === category
                    ? 'bg-green-600 text-white'
                    : 'bg-white text-green-700 hover:bg-green-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredPhotos.map((photo) => (
              <div
                key={photo.id}
                className="relative group overflow-hidden rounded-xl cursor-pointer"
                onClick={() => setLightboxImage(photo)}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white font-medium">{photo.category}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4">
          <div className="relative w-full max-w-5xl">
            <button
              onClick={() => setSelectedVideo(null)}
              className="absolute -top-12 right-0 text-white hover:text-red-400 transition-colors flex items-center gap-2"
            >
              <span className="text-lg">Close</span>
              <X size={32} />
            </button>
            <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
              <iframe
                src={selectedVideo.embedUrl}
                title={selectedVideo.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <h3 className="text-white text-xl font-semibold mt-4">{selectedVideo.title}</h3>
          </div>
        </div>
      )}

      {/* Lightbox */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div className="relative max-w-5xl w-full">
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-green-400"
            >
              <X size={32} />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="w-full h-auto rounded-lg"
            />
            <p className="text-green-300 text-center mt-4">{lightboxImage.alt}</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default Gallery
