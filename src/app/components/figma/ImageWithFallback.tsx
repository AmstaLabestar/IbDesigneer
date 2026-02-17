import React, { useEffect, useMemo, useState } from 'react'

const ERROR_IMG_SRC =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg=='

type ImageWithFallbackProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  fallbackSrc?: string
  fallbackSrcs?: string[]
}

export function ImageWithFallback(props: ImageWithFallbackProps) {
  const [didError, setDidError] = useState(false)
  const [sourceIndex, setSourceIndex] = useState(0)

  const { src, alt, style, className, fallbackSrc, fallbackSrcs, ...rest } = props

  const sourceList = useMemo(() => {
    const primary = typeof src === 'string' ? [src] : []
    const alternates = [
      ...(fallbackSrc ? [fallbackSrc] : []),
      ...(fallbackSrcs ?? []),
    ].filter((item): item is string => typeof item === 'string' && item.length > 0)

    return [...primary, ...alternates]
  }, [fallbackSrc, fallbackSrcs, src])

  useEffect(() => {
    setDidError(false)
    setSourceIndex(0)
  }, [sourceList])

  const handleError = () => {
    if (sourceIndex < sourceList.length - 1) {
      setSourceIndex((prev) => prev + 1)
      return
    }

    setDidError(true)
  }

  const activeSrc = sourceList[sourceIndex]

  return didError ? (
    <div
      className={`inline-block bg-gray-100 text-center align-middle ${className ?? ''}`}
      style={style}
    >
      <div className="flex items-center justify-center w-full h-full">
        <img src={ERROR_IMG_SRC} alt="Error loading image" {...rest} data-original-url={sourceList[0]} />
      </div>
    </div>
  ) : (
    <img src={activeSrc} alt={alt} className={className} style={style} {...rest} onError={handleError} />
  )
}
