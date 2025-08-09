"use client"

import { PropsWithChildren, useRef, useState } from "react";
import { TiLocationArrow } from "react-icons/ti";
import Image from "next/image";
import imageCc from "@/assets/images/image-cc.jpg";
import project13 from "@/assets/images/project-13.jpg";

interface BentoTiltProps {
  className?: string;
}

const BentoTilt = ({
  children,
  className = "",
}: PropsWithChildren<BentoTiltProps>) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!itemRef.current) return;

    const { left, top, width, height } =
      itemRef.current.getBoundingClientRect();

    const relativeX = (e.clientX - left) / width;
    const relativeY = (e.clientY - top) / height;

    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(0.98, 0.98, 0.98)`;

    setTransformStyle(newTransform);
  };
  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  return (
    <div
      ref={itemRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};

interface BentoCardProps {
  src: string;
  title: React.ReactNode;
  description?: string;
}

const BentoCard = ({ src, title, description }: BentoCardProps) => {
  return (
    <article className="relative size-full">
      <video
        src={src}
        loop
        muted
        autoPlay
        className="absolute left-0 top-0 size-full object-cover object-center"
      />

      <div className="relative z-10 flex size-full flex-col justify-between p-3 sm:p-4 md:p-5 text-white bg-black/40">
        <div>
          <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-playfair font-bold leading-tight">{title}</h1>
          {description && (
            <p className="text-sm sm:text-base md:text-lg mt-2 sm:mt-3 max-w-full sm:max-w-64 leading-relaxed">{description}</p>
          )}
        </div>
      </div>
    </article>
  );
};

export const Features = () => {
  return (
    <section className="bg-white py-10 sm:py-16 md:py-20">
      <div className="w-full max-w-sm mx-auto sm:max-w-none px-4 sm:px-4 md:px-6 lg:px-8 lg:max-w-7xl lg:mx-auto">
        <div className="px-2 sm:px-4 md:px-5 py-8 sm:py-12 md:py-16">
          <p className="font-playfair text-xl sm:text-2xl md:text-3xl font-bold text-green-800 mb-3 sm:mb-4">
            🎯 Strategic Operations Overview
          </p>

          <p className="max-w-2xl font-playfair text-base sm:text-lg text-gray-600 leading-relaxed px-1">
            Explore the comprehensive tactical approach and strategic initiatives that define Operation Bunyan Al Marsoos - a coordinated defense response ensuring national security.
          </p>
        </div>

        <BentoTilt className="border border-green-200 bg-white shadow-lg relative mb-4 sm:mb-6 md:mb-7 h-64 sm:h-80 md:h-96 w-full overflow-hidden rounded-xl md:h-[65vh]">
          <BentoCard
            src="/videos/video-33.mp4"
            title={
              <>
                Oper<b className="text-green-600">a</b>tion
              </>
            }
            description="A comprehensive strategic military response defending national sovereignty and territorial integrity."
          />
        </BentoTilt>

        <div
          id="operations"
          className="flex flex-col sm:flex sm:flex-col md:grid md:h-[135vh] md:grid-cols-2 md:grid-rows-3 gap-3 sm:gap-5 md:gap-7"
        >
          <BentoTilt className="border border-green-200 bg-white shadow-lg overflow-hidden rounded-xl row-span-1 sm:col-span-1 sm:row-span-2 h-64 sm:h-80 md:h-auto">
            <BentoCard
              src="/videos/video-25.mp4"
              title={
                <>
                  Bun<b className="text-green-600">y</b>an
                </>
              }
              description="Unified military structure - strategic coordination across multiple defense sectors."
            />
          </BentoTilt>

          <BentoTilt className="border border-green-200 bg-white shadow-lg overflow-hidden rounded-xl row-span-1 sm:col-span-1 h-64 sm:h-80 md:h-auto">
            <BentoCard
              src="/videos/video-16.mp4"
              title={
                <>
                  Al-M<b className="text-green-600">a</b>rsoos
                </>
              }
              description="Defensive fortification strategy - protecting strategic locations and civilian areas."
            />
          </BentoTilt>

          <BentoTilt className="border border-green-200 bg-white shadow-lg overflow-hidden rounded-xl sm:col-span-1 h-64 sm:h-80 md:h-auto">
            <article className="relative size-full">
              <Image
                src={project13}
                alt="Tactical Operations"
                className="absolute left-0 top-0 size-full object-cover object-center"
                fill
              />

              <div className="relative z-10 flex size-full flex-col justify-between p-3 sm:p-4 md:p-5 text-white bg-black/40">
                <div>
                  <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-playfair font-bold leading-tight">
                    Tact<b className="text-green-600">i</b>cal
                  </h1>
                  <p className="text-sm sm:text-base md:text-lg mt-2 sm:mt-3 max-w-full sm:max-w-64 leading-relaxed">
                    Precision strike capabilities - neutralizing threats while minimizing collateral impact.
                  </p>
                </div>
              </div>
            </article>
          </BentoTilt>

          <BentoTilt className="border border-green-200 bg-white shadow-lg overflow-hidden rounded-xl sm:col-span-1 h-64 sm:h-80 md:h-auto">
            <article className="relative size-full">
              <Image
                src="/image-mm.jfif"
                alt="Updates Operations"
                className="absolute left-0 top-0 size-full object-cover object-center"
                fill
              />

              <div className="relative z-10 flex size-full flex-col justify-between p-3 sm:p-4 md:p-5 text-white bg-black/40">
                <div>
                  <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-playfair font-bold leading-tight">
                    Upd<b className="text-green-600">a</b>tes
                  </h1>
                  <p className="text-sm sm:text-base md:text-lg mt-2 sm:mt-3 max-w-full sm:max-w-64 leading-relaxed">
                    Continuous operational updates and strategic developments in real-time monitoring.
                  </p>
                </div>
              </div>
            </article>
          </BentoTilt>

          <BentoTilt className="border border-green-200 bg-white shadow-lg overflow-hidden rounded-xl sm:col-span-1 h-64 sm:h-80 md:h-auto">
            <article className="relative size-full">
              <Image
                src={imageCc}
                alt="Security Operations"
                className="absolute left-0 top-0 size-full object-cover object-center"
                fill
              />

              <div className="relative z-10 flex size-full flex-col justify-between p-3 sm:p-4 md:p-5 text-white bg-black/40">
                <div>
                  <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-playfair font-bold leading-tight">
                    Sec<b className="text-green-600">u</b>rity
                  </h1>
                  <p className="text-sm sm:text-base md:text-lg mt-2 sm:mt-3 max-w-full sm:max-w-64 leading-relaxed">
                    Advanced security protocols and defensive measures ensuring maximum protection coverage.
                  </p>
                </div>
              </div>
            </article>
          </BentoTilt>
        </div>
      </div>
    </section>
  );
};