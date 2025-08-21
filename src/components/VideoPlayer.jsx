import React, { useState, useEffect, useRef } from 'react'

const VideoPlayer = ({ poster, src, title }) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const videoRef = useRef(null)
  const triggerRef = useRef(null)
  const modalRef = useRef(null)

  const openModal = () => {
    setIsModalOpen(true)
    window.dataLayer?.push({ event: "video_open", label: "hero_60s" })
  }

  const closeModal = () => {
    setIsModalOpen(false)
    if (videoRef.current) {
      videoRef.current.pause()
    }
    triggerRef.current?.focus()
  }

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isModalOpen) {
        closeModal()
      }
    }

    if (isModalOpen) {
      document.addEventListener('keydown', handleKeyDown)
      return () => document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isModalOpen])

  // Focus trap
  useEffect(() => {
    if (isModalOpen && modalRef.current) {
      const focusableElements = modalRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      const handleTabKey = (e) => {
        if (e.key === 'Tab') {
          if (e.shiftKey) {
            if (document.activeElement === firstElement) {
              e.preventDefault()
              lastElement.focus()
            }
          } else {
            if (document.activeElement === lastElement) {
              e.preventDefault()
              firstElement.focus()
            }
          }
        }
      }

      document.addEventListener('keydown', handleTabKey)
      firstElement?.focus()

      return () => document.removeEventListener('keydown', handleTabKey)
    }
  }, [isModalOpen])

  return (
    <>
      {/* Video Poster with Play Button */}
      <div className="relative group cursor-pointer" onClick={openModal}>
        <img
          src={poster}
          alt={title}
          className="w-full h-full object-cover rounded-2xl"
        />
        <div className="absolute inset-0 bg-black/20 rounded-2xl flex items-center justify-center group-hover:bg-black/30 transition-colors">
          <button
            ref={triggerRef}
            data-testid="video-trigger"
            className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-200 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label={`Play ${title}`}
          >
            <svg className="w-8 h-8 text-accent ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
          <div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-title"
            className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden"
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              aria-label="Close video"
            >
              <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <video
              ref={videoRef}
              src={src}
              controls
              autoPlay
              muted
              className="w-full h-full"
              aria-describedby="video-title"
            >
              Your browser does not support the video tag.
            </video>
            <h2 id="video-title" className="sr-only">{title}</h2>
          </div>
        </div>
      )}
    </>
  )
}

export default VideoPlayer
