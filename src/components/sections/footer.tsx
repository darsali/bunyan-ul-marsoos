"use client"

import Link from "next/link"
import { FC, MouseEvent, useEffect } from "react"

import { useInView } from "motion/react"

import { NAV_ITEMS } from "@/constants"

import { useTextRevealAnimation } from "@/hooks/use-text-reveal-animation"

import { Button } from "@/components/ui/button"

export const Footer: FC = () => {
  const { scope, entranceAnimation } = useTextRevealAnimation()
  const inView = useInView(scope, { once: true })

  useEffect(() => {
    if (inView) {
      entranceAnimation()
    }
  }, [inView, scope, entranceAnimation])

  const handleClickNavItem = (e: MouseEvent<HTMLElement>) => {
    e.preventDefault()

    const url = new URL((e.currentTarget as HTMLAnchorElement).href)
    const hash = url.hash

    const target = document.querySelector(hash)

    if (!target) return

    target.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="bg-foreground text-background overflow-hidden w-full max-w-full" id="contact">
      <div className="w-full px-4 md:px-8 lg:max-w-7xl lg:mx-auto lg:px-8">
        <div className="py-16 md:py-20 lg:py-24">
          <div className="flex items-center gap-3 pb-6">
            <div className="size-3 animate-pulse rounded-full bg-green-400"></div>
            <span className="uppercase">Long Live Pakistan Long Live Pak Army</span>
          </div>

          <div className="grid md:grid-cols-3 md:items-center">
            <div className="md:col-span-2">
              <h2
                className="mt-16 md:mt-20 text-4xl font-bold md:text-7xl lg:text-8xl break-words max-w-full"
                ref={scope}
              >
                Long Live Pakistan<br />Long Live Pak Army
              </h2>
              <Button variant="outline" className="mt-1 text-xs sm:text-sm md:text-base">
                <span>info@pakistanarmy.gov.pk</span>
                <div className="size-5 overflow-hidden">
                  <div className="flex h-6 w-12 transition-transform duration-300 group-hover/button:-translate-x-1/2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="size-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
                      />
                    </svg>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="size-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
                      />
                    </svg>
                  </div>
                </div>
              </Button>
            </div>
            <div className="md:col-span-1">
              <nav className="mt-16 flex flex-col items-start gap-8 md:mt-0 md:items-end">
                {NAV_ITEMS.map(({ href, label }) => (
                  <Button
                    variant="text"
                    className="text-lg"
                    asChild
                    key={label}
                    onClick={handleClickNavItem}
                  >
                    <Link href={href}>{label}</Link>
                  </Button>
                ))}
              </nav>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 mt-16">
          <div className="py-8 text-sm text-center max-w-full break-words space-y-4">
            <div className="relative flex justify-center items-center pb-4">
              <h3 className="text-green-400 font-bold text-2xl md:text-3xl lg:text-4xl tracking-wide animate-pulse shadow-lg text-center">
                Operation Bunyan-Al-Marsoos
              </h3>
              <div className="absolute inset-0 flex justify-center items-center text-green-400 font-bold text-2xl md:text-3xl lg:text-4xl tracking-wide opacity-30 blur-sm">
                Operation Bunyan-Al-Marsoos
              </div>
            </div>
            <p className="text-white/70 font-semibold text-sm">Made By Mehboob Ali Dars</p>
            <p className="text-white/60 font-normal text-xs">Email: darsmehboob0@gmail.com</p>
            <div className="flex items-center justify-center gap-2 text-white/60 font-normal text-xs">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.531 3.506z"/>
              </svg>
              <span>0332-2847506</span>
            </div>
            <p className="text-white/60 font-normal text-xs">Copyright &copy; All rights reserved</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
