import { Stamp } from '@/components/camera/stamp'
import { MapCrop, TerrainMap } from '@/components/sitac/terrain-map'
import type { AibLocale } from '@/lib/locale'
import { DEMO_POSITION } from '@/lib/sitac/demo-incident'

export function PhoneMap({ stampLocale }: { stampLocale?: AibLocale }) {
  return (
    <span className="@container absolute inset-0 block overflow-hidden bg-aib-land">
      <MapCrop x={DEMO_POSITION.x} y={DEMO_POSITION.y} zoom={4}>
        <TerrainMap alwaysLight />
      </MapCrop>
      <span className="absolute top-1/2 left-1/2 size-[5cqw] -translate-1/2 rounded-full border-[0.9cqw] border-white bg-[#0a84ff] shadow-[0_0_0.5rem_rgb(0_0_0/0.3)]" />
      {stampLocale ? (
        <Stamp
          locale={stampLocale}
          className="top-[3cqw] left-[3cqw] rounded-[1.5cqw] bg-white/80 px-[2cqw] py-[1.2cqw] text-[3.2cqw] text-black"
        />
      ) : null}
    </span>
  )
}
