import Image from 'next/image'
import { PhoneMap } from '@/components/camera/phone/phone-map'
import { photos, type PhotoId } from '@/lib/photos'
import { cn } from '@/lib/utils'

export type Shot = { id: number; photo: PhotoId | 'map'; zoom: number }

export const FIRST_SHOTS: Shot[] = [
  { id: 2, photo: 'lasConchas', zoom: 1 },
  { id: 1, photo: 'smokeColumn', zoom: 2 },
  { id: 0, photo: 'lasConchas', zoom: 2 },
]

export const MAX_SHOTS = 6

export function Thumb({ shot, className }: { shot: Shot; className?: string }) {
  return (
    <span className={cn('absolute inset-0 overflow-hidden', className)}>
      {shot.photo === 'map' ? (
        <PhoneMap />
      ) : (
        <Image
          src={photos[shot.photo].src}
          alt=""
          fill
          sizes="240px"
          className="origin-[52%_88%] object-cover"
          style={{ transform: `scale(${shot.zoom})` }}
        />
      )}
    </span>
  )
}
