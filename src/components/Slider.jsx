import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import 'bootstrap/dist/css/bootstrap.min.css'
import { getImageUrl } from '../utils/imageHelper'
import { API_BASE_URL } from '../config/api'

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [slides, setSlides] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchSliders()
  }, [])

  const fetchSliders = async () => {
    setLoading(true)
    try {
      console.log('Fetching sliders from:', `${API_BASE_URL}/sliders.php`)
      const response = await fetch(`${API_BASE_URL}/sliders.php`)
      const data = await response.json()
      console.log('Slider response:', data)

      if (data.success && data.data && data.data.length > 0) {
        // Filter out sliders without any media
        const mediaSliders = data.data.filter(slider => slider.image || slider.video)
        setSlides(mediaSliders)
      }
    } catch (error) {
      console.error('❌ Error fetching sliders:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (slides.length > 0) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length)
      }, 5000)
      return () => clearInterval(timer)
    }
  }, [slides.length])

  const goToSlide = (index) => {
    setCurrentSlide(index)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  if (loading) {
    return (
      <div style={{
        height: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f8f9fa'
      }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    )
  }

  if (slides.length === 0) {
    return (
      <div style={{
        height: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f8f9fa'
      }}>
        <div className="text-center">
          <h3 className="text-muted">No banner images available</h3>
          <p className="text-muted">Please add slider banners from the admin panel.</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <style>{`
        .fullscreen-slider {
          position: relative;
          width: 100%;
          height: 70vh;
          overflow: hidden;
          background: #000;
        }

        .slide-fullscreen {
          position: absolute;
          width: 100%;
          height: 100%;
          opacity: 0;
          transition: opacity 0.8s ease-in-out;
        }

        .slide-fullscreen.active {
          opacity: 1;
        }

        .slide-fullscreen img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .slider-nav-fullscreen {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 12px;
          z-index: 20;
        }

        .slider-dot-fullscreen {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.5);
          cursor: pointer;
          transition: all 0.3s ease;
          border: 2px solid rgba(255, 255, 255, 0.3);
        }

        .slider-dot-fullscreen.active {
          background-color: #fff;
          width: 32px;
          border-radius: 6px;
        }

        .slider-btn-fullscreen {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background-color: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          color: white;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          z-index: 15;
        }

        .slider-btn-fullscreen:hover {
          background-color: rgba(255, 255, 255, 0.3);
          transform: translateY(-50%) scale(1.1);
        }

        .slider-prev-fullscreen {
          left: 30px;
        }

        .slider-next-fullscreen {
          right: 30px;
        }

        @media (max-width: 768px) {
          .fullscreen-slider {
            height: 50vh;
          }

          .slider-btn-fullscreen {
            width: 40px;
            height: 40px;
          }

          .slider-prev-fullscreen {
            left: 15px;
          }

          .slider-next-fullscreen {
            right: 15px;
          }

          .slider-nav-fullscreen {
            bottom: 20px;
          }
        }

        @media (max-width: 480px) {
          .fullscreen-slider {
            height: 40vh;
          }

          .slider-btn-fullscreen {
            width: 36px;
            height: 36px;
          }

          .slider-btn-fullscreen svg {
            width: 18px;
            height: 18px;
          }
        }
      `}</style>
      <div className="fullscreen-slider">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`slide-fullscreen ${index === currentSlide ? 'active' : ''}`}
          >
            <a
              href={slide.button_link || '#'}
              target="_blank"
              rel="noopener noreferrer"
              style={{ width: '100%', height: '100%', display: 'block' }}
              onClick={(e) => {
                if (!slide.button_link) e.preventDefault();
              }}
            >
              {slide.video ? (
                <video
                  src={getImageUrl(slide.video)}
                  autoPlay
                  muted
                  loop
                  playsInline
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => {
                    console.error('Video load failed', e)
                  }}
                />
              ) : (
                <img
                  src={getImageUrl(slide.image)}
                  alt={`Banner ${index + 1}`}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/1920x600?text=Banner+Image';
                  }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              )}
            </a>
          </div>
        ))}

        {/* Navigation Buttons */}
        {slides.length > 1 && (
          <>
            <button className="slider-btn-fullscreen slider-prev-fullscreen" onClick={prevSlide}>
              <ChevronLeft size={24} />
            </button>
            <button className="slider-btn-fullscreen slider-next-fullscreen" onClick={nextSlide}>
              <ChevronRight size={24} />
            </button>

            {/* Dots */}
            <div className="slider-nav-fullscreen">
              {slides.map((_, index) => (
                <div
                  key={index}
                  className={`slider-dot-fullscreen ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Slider