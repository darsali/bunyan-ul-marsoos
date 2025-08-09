"use client"

import { FC, useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"

export const Videos: FC = () => {
  const sectionRef = useRef(null)
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })
  
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -50])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -150])
  const y4 = useTransform(scrollYProgress, [0, 1], [0, -75])

  return (
    <section className="section" id="videos" ref={sectionRef}>
      <div className="w-full px-4 md:px-8 lg:max-w-7xl lg:mx-auto lg:px-8">
        <div className="text-left mb-12 w-full md:w-full lg:px-4 pt-8 relative z-0">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-playfair font-bold mb-8 flex items-center gap-4">
            <motion.div 
              className="w-3 h-3 md:w-4 md:h-4 lg:w-5 lg:h-5 bg-green-800 rounded-full"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.8, 1, 0.8],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatDelay: 0.5,
                ease: "easeInOut"
              }}
            />
            Operation Videos
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Video 15 */}
          <div className="flex-shrink-0">
            <div className="relative w-full h-64 rounded-xl overflow-hidden shadow-2xl bg-black">
              <video
                className="w-full h-full object-cover"
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
              >
                <source src="/videos/video-15.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          {/* Video 16 */}
          <div className="flex-shrink-0">
            <div className="relative w-full h-64 rounded-xl overflow-hidden shadow-2xl bg-black">
              <video
                className="w-full h-full object-cover"
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
              >
                <source src="/videos/video-16.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          {/* Video 19 */}
          <div className="flex-shrink-0">
            <div className="relative w-full h-64 rounded-xl overflow-hidden shadow-2xl bg-black">
              <video
                className="w-full h-full object-cover object-center"
                style={{ objectFit: 'cover', objectPosition: 'center top' }}
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
              >
                <source src="/videos/video-19.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          {/* Video 21 */}
          <div className="flex-shrink-0">
            <div className="relative w-full h-64 rounded-xl overflow-hidden shadow-2xl bg-black">
              <video
                className="w-full h-full"
                style={{ objectFit: 'cover', objectPosition: 'center' }}
                muted
                autoPlay
                loop
                playsInline
                preload="metadata"
              >
                <source src="/videos/video-21.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}