import Image from "next/image"
import Link from "next/link"
import { FC } from "react"

import bunyanLogo from "@/assets/images/bunyan-logo.png"

export const Header: FC = () => {
  return (
    <header className="fixed top-0 left-0 z-10 w-full backdrop-blur-md">
      <div className="container !max-w-full">
        <div className="flex h-20 items-center justify-between">
          <div>
            <Link href="/" className="flex items-center gap-4">
              <Image
                src={bunyanLogo}
                alt="Operation Bunyan Al Marsoos Logo"
                width={60}
                height={60}
                className="object-contain"
              />
              <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-green-600 font-playfair tracking-wide">
                Operation Bunyan Al Marsoos
              </h1>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
