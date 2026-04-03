'use client'

import { useEffect, useRef } from 'react'

interface AdBannerProps {
  position: 'top' | 'sidebar' | 'content' | 'bottom'
}

export default function AdBanner({ position }: AdBannerProps) {
  const adRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Monetag ads will auto-initialize
    // This component provides the container
  }, [])

  const positionClasses = {
    top: 'w-full h-[90px] mb-8',
    sidebar: 'w-[300px] h-[250px]',
    content: 'w-full h-[250px] my-8',
    bottom: 'w-full h-[90px] mt-8',
  }

  return (
    <div className={`${positionClasses[position]} bg-gray-100 rounded-lg flex items-center justify-center border border-gray-200`}>
      <div ref={adRef} className="w-full h-full flex items-center justify-center">
        <span className="text-gray-400 text-sm">Advertisement</span>
      </div>
    </div>
  )
}
