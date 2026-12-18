import Image from 'next/image'
import { cn } from '@/lib/utils'

interface SectionBackdropImageProps {
  lightSrc: string
  darkSrc: string
  priority?: boolean
  sizes?: string
  maskClassName?: string
  lightOpacityClass?: string
  darkOpacityClass?: string
  scrimClassName?: string
  className?: string
}

/**
 * Renders an atmospheric, theme-aware architectural background image strictly
 * scoped to decorative layers (zero layout shift, radial edge masking, WCAG-safe scrims).
 */
export function SectionBackdropImage({
  lightSrc,
  darkSrc,
  priority = false,
  sizes = '100vw',
  maskClassName = '[mask-image:radial-gradient(ellipse_90%_85%_at_55%_45%,black_25%,transparent_90%)]',
  lightOpacityClass = 'opacity-80',
  darkOpacityClass = 'opacity-75',
  scrimClassName,
  className,
}: SectionBackdropImageProps) {
  return (
    <div
      className={cn('absolute inset-0 pointer-events-none select-none overflow-hidden', className)}
      aria-hidden="true"
    >
      <div className={cn('relative w-full h-full', maskClassName)}>
        <Image
          src={lightSrc}
          alt=""
          fill
          priority={priority}
          fetchPriority={priority ? 'high' : undefined}
          sizes={sizes}
          quality={85}
          className={cn(
            'object-cover object-center dark:hidden transition-opacity duration-500',
            lightOpacityClass
          )}
        />
        <Image
          src={darkSrc}
          alt=""
          fill
          priority={priority}
          fetchPriority={priority ? 'high' : undefined}
          sizes={sizes}
          quality={85}
          className={cn(
            'hidden dark:block object-cover object-center transition-opacity duration-500',
            darkOpacityClass
          )}
        />
      </div>
      {scrimClassName && <div className={cn('absolute inset-0', scrimClassName)} />}
    </div>
  )
}
