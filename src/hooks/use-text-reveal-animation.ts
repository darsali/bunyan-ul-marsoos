"use client"

import { useEffect } from "react"

import { stagger, useAnimate } from "motion/react"
import SplitType from "split-type"

export const useTextRevealAnimation = () => {
  const [scope, animate] = useAnimate()

  useEffect(() => {
    if (scope.current) {
      new SplitType(scope.current, {
        types: "lines,words",
        tagName: "span",
      })
      
      // Remove extra spacing from generated lines
      const lines = scope.current.querySelectorAll('.line')
      lines.forEach((line: HTMLElement) => {
        line.style.marginBottom = '0'
        line.style.lineHeight = '1.2'
      })
    }
  }, [scope])

  const entranceAnimation = () => {
    if (!scope.current) return Promise.resolve();
    return animate(
      scope.current.querySelectorAll(".word"),
      {
        transform: "translateY(-100%)",
      },
      {
        duration: 0.5,
        delay: stagger(0.15),
      },
    )
  }

  const exitAnimation = () => {
    if (!scope.current) return Promise.resolve();
    return animate(
      scope.current.querySelectorAll(".word"),
      {
        transform: "translateY(100%)",
      },
      {
        duration: 0.3,
        delay: stagger(-0.025, {
          startDelay: scope.current.querySelectorAll(".word").length * 0.025,
        }),
      },
    )
  }

  return { scope, entranceAnimation, exitAnimation }
}
