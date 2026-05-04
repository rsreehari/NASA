"use client"

import { useState } from "react"
import Image from "next/image"

interface ImageWithFallbackProps {
  src: string
  alt: string
  fallbackSrc?: string
  className?: string
  fill?: boolean
  priority?: boolean
  unoptimized?: boolean
  sizes?: string
  style?: React.CSSProperties
}

export function ImageWithFallback({
  src,
  alt,
  fallbackSrc = "/placeholder.jpg",
  className = "",
  fill,
  priority,
  unoptimized = true,
  sizes,
  style,
}: ImageWithFallbackProps) {
  const [imageSrc, setImageSrc] = useState(src)
  const [hasError, setHasError] = useState(false)

  const handleError = () => {
    setHasError(true)
    if (imageSrc !== fallbackSrc) {
      setImageSrc(fallbackSrc)
    }
  }

  if (fill) {
    return (
      <Image
        src={imageSrc}
        alt={alt}
        fill
        className={className}
        priority={priority}
        unoptimized={unoptimized}
        sizes={sizes}
        style={style}
        onError={handleError}
      />
    )
  }

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      style={style}
      onError={handleError}
    />
  )
}
