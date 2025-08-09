"use client"

import { FC, useState, useEffect } from "react"
import Image from "next/image"

import { motion } from "motion/react"

import { DUMMY_PROJECTS } from "@/constants/projects"

export const Projects: FC = () => {
  const [timeElapsed, setTimeElapsed] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const operationDate = new Date('2025-05-10T00:00:00')
    
    const updateTimer = () => {
      const now = new Date()
      const diff = now.getTime() - operationDate.getTime()
      
      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)
      
      setTimeElapsed({ days, hours, minutes, seconds })
    }

    updateTimer()
    const interval = setInterval(updateTimer, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section className="section relative overflow-hidden mt-8 md:mt-16 lg:mt-20 mb-8 md:mb-12 lg:mb-16" id="projects">
      <div className="w-full px-4 md:px-8 lg:max-w-7xl lg:mx-auto lg:px-8">
        {/* Time Counter */}
        <motion.div 
          className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl px-3 py-4 sm:p-6 mb-8 shadow-lg w-full md:w-full lg:max-w-4xl lg:mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.h3 
            className="text-xl md:text-2xl font-bold text-white text-center mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            ⏱️ Time Since Operation
          </motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <motion.div 
              className="bg-white/20 backdrop-blur-sm rounded-lg px-2 py-2 sm:p-3 hover:bg-white/30 transition-all duration-300"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="text-2xl md:text-4xl font-bold text-white"
                key={timeElapsed.days}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {timeElapsed.days}
              </motion.div>
              <div className="text-sm md:text-base text-green-100">Days</div>
            </motion.div>
            <motion.div 
              className="bg-white/20 backdrop-blur-sm rounded-lg px-2 py-2 sm:p-3 hover:bg-white/30 transition-all duration-300"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="text-2xl md:text-4xl font-bold text-white"
                key={timeElapsed.hours}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {timeElapsed.hours}
              </motion.div>
              <div className="text-sm md:text-base text-green-100">Hours</div>
            </motion.div>
            <motion.div 
              className="bg-white/20 backdrop-blur-sm rounded-lg px-2 py-2 sm:p-3 hover:bg-white/30 transition-all duration-300"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="text-2xl md:text-4xl font-bold text-white"
                key={timeElapsed.minutes}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {timeElapsed.minutes}
              </motion.div>
              <div className="text-sm md:text-base text-green-100">Minutes</div>
            </motion.div>
            <motion.div 
              className="bg-white/20 backdrop-blur-sm rounded-lg px-2 py-2 sm:p-3 hover:bg-white/30 transition-all duration-300"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="text-2xl md:text-4xl font-bold text-white"
                key={timeElapsed.seconds}
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                {timeElapsed.seconds}
              </motion.div>
              <div className="text-sm md:text-base text-green-100">Seconds</div>
            </motion.div>
          </div>
        </motion.div>

        <div className="text-left mb-12 w-full md:w-full lg:pl-4 mt-8 md:mt-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold text-foreground mt-4 md:mt-6">
            Operation Bunyan Al Marsoos
          </h2>
        </div>
      </div>
      
      {/* Full width scrolling container - no container class */}
      <div className="relative w-full">
        <div className="relative">
          {/* First Row - Right to Left */}
          <div className="flex gap-6 mb-6">
            <motion.div
              className="flex gap-6 shrink-0"
              animate={{ x: [0, -1000] }}
              transition={{ 
                duration: 20, 
                repeat: Infinity, 
                ease: "linear" 
              }}
            >
              {[...DUMMY_PROJECTS, ...DUMMY_PROJECTS].map((project, index) => (
                <div 
                  key={`row1-${index}`} 
                  className="w-80 h-48 relative rounded-lg overflow-hidden shadow-lg"
                >
                  <Image
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Second Row - Left to Right */}
          <div className="flex gap-6">
            <motion.div
              className="flex gap-6 shrink-0"
              animate={{ x: [-1000, 0] }}
              transition={{ 
                duration: 20, 
                repeat: Infinity, 
                ease: "linear" 
              }}
            >
              {[...DUMMY_PROJECTS, ...DUMMY_PROJECTS].map((project, index) => (
                <div 
                  key={`row2-${index}`} 
                  className="w-80 h-48 relative rounded-lg overflow-hidden shadow-lg"
                >
                  <Image
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
