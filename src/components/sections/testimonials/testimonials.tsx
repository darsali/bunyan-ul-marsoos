"use client"

import { FC, useRef, useState, useEffect } from "react"

import { AnimatePresence, motion, useScroll, useTransform } from "motion/react"

import {
  DUMMY_TESTIMONIALS,
  TESTIMONIALS_SECTION_TITLE,
} from "@/constants/testimonials"

import { Testimonial } from "./components"
import testimonialImage from "@/assets/images/testimonial-1.webp"

export const Testimonials: FC = () => {
  const titleRef = useRef(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const { scrollYProgress } = useScroll({
    target: titleRef,
    offset: ["start end", "end start"],
  })
  const transformTop = useTransform(scrollYProgress, [0, 1], ["0%", "15%"])
  const transformBottom = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"])

  const [testimonialIndex, setTestimonialIndex] = useState(0)
  const [showOverlay, setShowOverlay] = useState(false)
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0)
  const totalVideos = 5

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleTimeUpdate = () => {
      const currentTime = video.currentTime
      
      if (currentTime >= 24 && currentTime <= 27) {
        setShowOverlay(true)
      } else {
        setShowOverlay(false)
      }

    }

    video.addEventListener('timeupdate', handleTimeUpdate)
    return () => video.removeEventListener('timeupdate', handleTimeUpdate)
  }, [])

  const handleClickPrev = () => {
    const carousel = document.getElementById('video-carousel')
    if (carousel) {
      const scrollAmount = 288 // width of video box (272) + gap (16)
      carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' })
    }
    setCurrentVideoIndex((prev) => (prev === 0 ? totalVideos - 1 : prev - 1))
  }
  
  const handleClickNext = () => {
    const carousel = document.getElementById('video-carousel')
    if (carousel) {
      const scrollAmount = 288 // width of video box (272) + gap (16)
      carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
    setCurrentVideoIndex((prev) => (prev === totalVideos - 1 ? 0 : prev + 1))
  }

  return (
    <section className="section" id="testimonials">
      <div className="w-full px-4 md:px-8 lg:max-w-7xl lg:mx-auto lg:px-8">
        <div className="text-center mb-12 w-full md:w-full lg:px-4 pt-8">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-playfair font-bold mb-8">
            🇵🇰 Operation Bunyan al-Marsoos – Strategic Airbase Strikes
          </h2>
        </div>
        
        <div className="relative">
          <div 
            id="video-carousel" 
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
          {/* Video Box 6 */}
          <div className="flex-shrink-0">
            <div className="relative w-72 h-96 rounded-xl overflow-hidden shadow-2xl bg-black">
              <motion.video
                className="w-full h-full object-cover"
                controls
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  repeatType: "reverse",
                  ease: "easeInOut"
                }}
              >
                <source src="/videos/video-30.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </motion.video>
            </div>
          </div>

          {/* Video Box */}
          <div className="flex-shrink-0">
            <div className="relative w-72 h-96 rounded-xl overflow-hidden shadow-2xl bg-black">
              <motion.video
                ref={videoRef}
                className="w-full h-full object-cover"
                controls
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  repeatType: "reverse",
                  ease: "easeInOut"
                }}
              >
                <source src="/videos/video-31.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </motion.video>
              
              {/* Bunyan al-Marsoos Overlay */}
              <AnimatePresence>
                {showOverlay && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm"
                  >
                    <div className="text-center px-4">
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 font-playfair">
                        Operation Bunyan
                      </h3>
                      <h3 className="text-2xl md:text-3xl font-bold text-green-400 font-playfair">
                        al-Marsoos
                      </h3>
                      <div className="flex items-center justify-center mt-2">
                        <div className="w-8 h-0.5 bg-green-400 mr-2"></div>
                        <span className="text-green-300 text-sm">🇵🇰</span>
                        <div className="w-8 h-0.5 bg-green-400 ml-2"></div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Reel Style Overlay */}
              <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full p-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              </div>
              
              {/* Bottom Gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
          </div>

          {/* Video Box 3 */}
          <div className="flex-shrink-0">
            <div className="relative w-72 h-96 rounded-xl overflow-hidden shadow-2xl bg-black">
              <motion.video
                className="w-full h-full object-cover"
                controls
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ 
                  duration: 5, 
                  repeat: Infinity, 
                  repeatType: "reverse",
                  ease: "easeInOut"
                }}
              >
                <source src="/videos/video-32.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </motion.video>
              
              {/* Reel Style Overlay */}
              <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full p-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              </div>
              
              {/* Bottom Gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
          </div>

          {/* Video Box 4 */}
          <div className="flex-shrink-0">
            <div className="relative w-72 h-96 rounded-xl overflow-hidden shadow-2xl bg-black">
              <motion.video
                className="w-full h-full object-cover"
                controls
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ 
                  duration: 3.5, 
                  repeat: Infinity, 
                  repeatType: "reverse",
                  ease: "easeInOut"
                }}
              >
                <source src="/videos/video-34.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </motion.video>
              
              {/* Reel Style Overlay */}
              <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full p-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              </div>
              
              {/* Bottom Gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
          </div>

          {/* Video Box 5 */}
          <div className="flex-shrink-0">
            <div className="relative w-72 h-96 rounded-xl overflow-hidden shadow-2xl bg-black">
              <motion.video
                className="w-full h-full object-cover"
                controls
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ 
                  duration: 4.5, 
                  repeat: Infinity, 
                  repeatType: "reverse",
                  ease: "easeInOut"
                }}
              >
                <source src="/videos/video-35.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </motion.video>
              
              {/* Reel Style Overlay */}
              <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full p-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              </div>
              
              {/* Bottom Gradient */}
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
          </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center items-center gap-8 mt-8">
          <button
            onClick={handleClickPrev}
            className="flex items-center justify-center w-12 h-12 bg-green-600 hover:bg-green-700 text-white rounded-full transition-colors duration-300"
            aria-label="Previous video"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={2} 
              stroke="currentColor" 
              className="w-6 h-6"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          
          <button
            onClick={handleClickNext}
            className="flex items-center justify-center w-12 h-12 bg-green-600 hover:bg-green-700 text-white rounded-full transition-colors duration-300"
            aria-label="Next video"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={2} 
              stroke="currentColor" 
              className="w-6 h-6"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>

        {/* Operation Information Section */}
        <div className="mt-12 w-full md:w-full lg:px-4 pr-2 md:pr-2">
          <div className="w-full md:w-full lg:w-full">
            <div className="bg-gradient-to-r from-green-50 to-white px-2 py-4 sm:p-8 rounded-2xl border border-green-200 shadow-lg">
              <h3 className="text-2xl md:text-3xl font-playfair font-bold text-green-800 mb-6 text-left pl-4">
                🎯 Primary Targets
              </h3>
              
              <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-8">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span className="text-gray-700">Pathankot Air Base</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span className="text-gray-700">Udhampur Air Base</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span className="text-gray-700">Gujarat Air Base</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span className="text-gray-700">Rajasthan Air Base</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span className="text-gray-700">BrahMos Missile Storage Site (Beas)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span className="text-gray-700">Nagrota Arms Depot</span>
                  </div>
                  <div className="flex items-center gap-2 sm:col-span-2 justify-center sm:justify-start">
                    <span className="text-green-600 font-bold">✓</span>
                    <span className="text-gray-700">Uri Field Support Depot</span>
                  </div>
                </div>
              </div>
              
              {/* Timeline Section */}
              <div className="mt-8">
                <h4 className="text-xl font-bold text-green-800 mb-4 text-left pl-4">📅 Timeline of Events</h4>
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg border-l-4 border-red-500 shadow-sm">
                    <h5 className="font-bold text-red-700 mb-2">April 22, 2025</h5>
                    <p className="text-gray-700">Attack on Hindu pilgrims in Pahalgam</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg border-l-4 border-red-600 shadow-sm">
                    <h5 className="font-bold text-red-800 mb-2">May 7, 2025</h5>
                    <p className="text-gray-700">India's Operation Sindur - Missile attacks on Pakistan</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg border-l-4 border-red-700 shadow-sm">
                    <h5 className="font-bold text-red-900 mb-2">May 9, 2025</h5>
                    <p className="text-gray-700">Indian attacks on Pakistani air bases</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg border-l-4 border-green-500 shadow-sm">
                    <h5 className="font-bold text-green-700 mb-2">May 10, 2025 - Morning</h5>
                    <p className="text-gray-700">General Asim Munir's Fajr prayer and recitation of Surah As-Saff</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg border-l-4 border-green-600 shadow-sm">
                    <h5 className="font-bold text-green-800 mb-2">May 10, 2025</h5>
                    <p className="text-gray-700">Launch of Operation Bunyan Al Marsoos</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg border-l-4 border-blue-600 shadow-sm">
                    <h5 className="font-bold text-blue-800 mb-2">May 10, 2025 - Evening</h5>
                    <p className="text-gray-700">Ceasefire declaration</p>
                  </div>
                </div>
              </div>

              {/* Important Statements Section */}
              <div className="mt-8">
                <h4 className="text-xl font-bold text-green-800 mb-4 text-left pl-4">💬 Important Statements</h4>
                <div className="space-y-6">
                  <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg">
                    <p className="text-blue-800 font-medium mb-3 italic">
                      "Pakistan's armed forces are ready to make every sacrifice for the defense of the country. We want peace, but we are not weak."
                    </p>
                    <div className="text-right">
                      <p className="font-bold text-blue-900">General Syed Asim Munir</p>
                      <p className="text-sm text-blue-700">Chief of Army Staff</p>
                    </div>
                  </div>
                  
                  <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded-lg">
                    <p className="text-green-800 font-medium mb-3 italic">
                      "This operation is a manifestation of the Pakistani nation's unity and resolve. We have proven that we stand like a solid wall."
                    </p>
                    <div className="text-right">
                      <p className="font-bold text-green-900">Defense Analyst</p>
                      <p className="text-sm text-green-700">Senior Analyst</p>
                    </div>
                  </div>
                  
                  <div className="bg-purple-50 border-l-4 border-purple-600 p-4 rounded-lg">
                    <p className="text-purple-800 font-medium mb-3 italic">
                      "Operation Bunyan Al Marsoos has proven Pakistan's expertise in modern warfare capabilities."
                    </p>
                    <div className="text-right">
                      <p className="font-bold text-purple-900">International Expert</p>
                      <p className="text-sm text-purple-700">Defense Affairs Expert</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tribute to Martyrs Section */}
              <div className="mt-8">
                <div className="bg-gradient-to-r from-green-700 to-green-800 border-2 border-green-900 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-white mb-4 text-left pl-4">🕊️ Tribute to the Martyrs</h4>
                  <div className="text-center space-y-4">
                    <p className="text-white font-semibold text-lg italic">
                      "The sacrifices of the martyrs will not go in vain. They will always remain alive in our hearts."
                    </p>
                    <p className="text-green-100">
                      We salute the sacrifices of our brave soldiers who laid down their lives in defense of the homeland.
                    </p>
                  </div>
                </div>
              </div>


            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
