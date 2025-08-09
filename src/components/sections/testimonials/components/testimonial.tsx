"use client"

import { StaticImageData } from "next/image"
import { ComponentProps, FC, useEffect } from "react"

import { motion, usePresence } from "motion/react"

import { cn } from "@/lib/utils"

import { useTextRevealAnimation } from "@/hooks/use-text-reveal-animation"

interface TestimonialProps extends ComponentProps<"div"> {
  quote: string
  name: string
  role: string
  company: string
  imagePositionY: number
  image: StaticImageData
}

export const Testimonial: FC<TestimonialProps> = ({
  quote,
  name,
  company,
  image,
  role,
  imagePositionY,
  className,
  ...props
}) => {
  const {
    scope: quoteScope,
    entranceAnimation: quoteEntranceAnimate,
    exitAnimation: quoteExitAnimate,
  } = useTextRevealAnimation()
  const {
    scope: citeScope,
    entranceAnimation: citeEntranceAnimate,
    exitAnimation: citeExitAnimate,
  } = useTextRevealAnimation()

  const [isPresence, safeToRemove] = usePresence()

  useEffect(() => {
    if (isPresence) {
      quoteEntranceAnimate().then(() => {
        citeEntranceAnimate()
      })
    } else {
      Promise.all([quoteExitAnimate(), citeExitAnimate()]).then(() => {
        safeToRemove()
      })
    }
  }, [
    citeEntranceAnimate,
    citeExitAnimate,
    quoteEntranceAnimate,
    quoteExitAnimate,
    isPresence,
    safeToRemove,
  ])

  return (
    <div
      className={cn(
        "grid md:grid-cols-5 md:items-center md:gap-8 lg:gap-16",
        className,
      )}
      {...props}
    >
      <div className="relative aspect-square md:col-span-2 md:aspect-[9/16]">
        <motion.div
          className="absolute h-full bg-stone-900"
          initial={{ width: "100%" }}
          animate={{ width: 0 }}
          exit={{ width: "100%" }}
          transition={{ duration: 0.5 }}
        />

        <motion.img
          src={image.src}
          alt={`${name} image`}
          // priority
          className="size-full object-contain"
          style={{
            objectPosition: `center center`,
          }}
        />
        
        <div className="relative aspect-square md:col-span-1 md:aspect-[9/16] overflow-hidden mt-4">
          <video
            className="absolute top-0 left-0 w-full h-full object-cover"
            controls
            muted
            loop
            autoPlay
            playsInline
            preload="metadata"
            style={{
              objectPosition: "center center",
              objectFit: "cover"
            }}
          >
            <source src="/videos/video-5.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
      
      <div className="md:col-span-3">
        <blockquote ref={quoteScope} className="mb-8">
          <p className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed">
            {quote}
          </p>
        </blockquote>

        <cite ref={citeScope} className="not-italic">
          <div className="text-lg font-medium">{name}</div>
          <div className="text-stone-600">
            {role} at {company}
          </div>
        </cite>
      </div>
    </div>
  )
}
