"use client"

import Image from "next/image"
import { FC, useEffect, useRef } from "react"

import { motion, useInView } from "motion/react"

import { INTRO_TITLE, INTRO_TEXT, INTRO_POINTS } from "@/constants"

import { useTextRevealAnimation } from "@/hooks/use-text-reveal-animation"

// Import project images
import project6 from "@/assets/images/project-6.webp"
import project8 from "@/assets/images/project-8.jpg"
import project10 from "@/assets/images/project-10.jpg"
import project11 from "@/assets/images/project-11.png"
import project12 from "@/assets/images/project-12.jpg"
import project13 from "@/assets/images/project-13.jpg"

const introImages = [
  { src: project6, alt: "Operation Image 1" },
  { src: project8, alt: "Operation Image 2" },
  { src: project10, alt: "Operation Image 3" },
  { src: project11, alt: "Operation Image 4" },
  { src: project12, alt: "Operation Image 5" },
  { src: project13, alt: "Operation Image 6" },
]

export const Intro: FC = () => {
  const sectionRef = useRef<HTMLElement>(null)

  const { scope, entranceAnimation } = useTextRevealAnimation()

  const inView = useInView(scope, { once: true })

  useEffect(() => {
    if (inView) {
      entranceAnimation()
    }
  }, [inView, scope, entranceAnimation])

  return (
    <section
      className="section mt-12 md:mt-16 lg:mt-20"
      id="intro"
      ref={sectionRef}
    >
      <div className="w-full px-4 md:px-8 lg:max-w-7xl lg:mx-auto lg:px-8">
        <div className="text-left mb-8 w-full md:w-full lg:pl-4">
          <div className="flex items-center justify-start gap-3 mb-6">
            <div className="w-3 h-3 bg-foreground rounded-full"></div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground font-playfair">
              {INTRO_TITLE}
            </h2>
          </div>
        </div>
        <div className="w-full md:w-full lg:max-w-6xl lg:mx-auto">
          <div className="space-y-4 mb-12">
            {INTRO_POINTS.map((point, index) => (
              <motion.div 
                key={index} 
                className="flex items-start gap-4 text-left"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <div className="text-green-600 text-xl font-bold mt-1">✓</div>
                <p className="text-lg md:text-xl lg:text-2xl leading-relaxed">{point}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
