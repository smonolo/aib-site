'use client'

import { useEffect, useState } from 'react'
import { CameraScreen } from '@/components/camera/phone/camera-screen'
import { PhoneIcon } from '@/components/camera/phone/controls'
import { MapScreen } from '@/components/camera/phone/map-screen'
import { PhoneFrame } from '@/components/camera/phone/phone-frame'
import { PhotoScreen } from '@/components/camera/phone/photo-screen'
import { PhotosScreen } from '@/components/camera/phone/photos-screen'
import { SettingsScreen } from '@/components/camera/phone/settings-screen'
import {
  FIRST_SHOTS,
  MAX_SHOTS,
  type Shot,
} from '@/components/camera/phone/shots'
import { TabBar, type PhoneTab } from '@/components/camera/phone/tab-bar'
import type { AibLocale } from '@/lib/locale'
import { uiCopy } from '@/lib/ui-copy'

const SHUTTER_BUSY_MS = 400
const TOAST_MS = 2200

export function Viewfinder({ locale }: { locale: AibLocale }) {
  const copy = uiCopy(locale).phone
  const [tab, setTab] = useState<PhoneTab>('camera')
  const [flashOn, setFlashOn] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [busy, setBusy] = useState(false)
  const [taken, setTaken] = useState(0)
  const [shots, setShots] = useState(FIRST_SHOTS)
  const [openShot, setOpenShot] = useState<number | null>(null)
  const [returnedFrom, setReturnedFrom] = useState<number | null>(null)
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null)

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), TOAST_MS)
    return () => window.clearTimeout(timer)
  }, [toast])

  const addShot = (photo: Shot['photo'], shotZoom: number) =>
    setShots(current =>
      [{ id: current[0].id + 1, photo, zoom: shotZoom }, ...current].slice(
        0,
        MAX_SHOTS
      )
    )
  const showToast = (text: string) =>
    setToast(current => ({ id: (current?.id ?? 0) + 1, text }))

  const takePhoto = () => {
    if (busy) return
    setBusy(true)
    setTaken(count => count + 1)
    addShot('smokeColumn', zoom)
    window.setTimeout(() => setBusy(false), SHUTTER_BUSY_MS)
  }

  const selectTab = (next: PhoneTab) => {
    setReturnedFrom(null)
    setTab(next)
  }

  return (
    <PhoneFrame label={copy.label}>
      {openShot !== null ? (
        <PhotoScreen
          locale={locale}
          shots={shots}
          selected={openShot}
          onSelect={setOpenShot}
          onBack={() => {
            setReturnedFrom(openShot)
            setOpenShot(null)
          }}
        />
      ) : (
        <>
          {tab === 'camera' ? (
            <CameraScreen
              locale={locale}
              zoom={zoom}
              onZoom={setZoom}
              flashOn={flashOn}
              onFlash={() => setFlashOn(on => !on)}
              busy={busy}
              taken={taken}
              lastShot={shots[0]}
              focusLastShot={returnedFrom !== null}
              onShoot={takePhoto}
              onOpenLast={() => setOpenShot(0)}
            />
          ) : null}
          {tab === 'map' ? (
            <MapScreen
              locale={locale}
              onSave={() => {
                addShot('map', 1)
                showToast(copy.mapSaved)
              }}
              onCopied={() => showToast(copy.copied)}
            />
          ) : null}
          {tab === 'photos' ? (
            <PhotosScreen
              locale={locale}
              shots={shots}
              focusedShot={returnedFrom}
              onOpen={setOpenShot}
            />
          ) : null}
          {tab === 'settings' ? <SettingsScreen locale={locale} /> : null}
          <TabBar locale={locale} tab={tab} onSelect={selectTab} />
        </>
      )}
      <div role="status">
        {toast ? (
          <p
            key={`toast-${toast.id}`}
            className="absolute inset-x-4 top-17.5 z-3 flex animate-in items-center gap-3 rounded-[calc(16*var(--pt))] border border-aib-border bg-aib-surface px-4 py-3.5 text-[calc(15*var(--pt))] font-semibold shadow-lg fade-in slide-in-from-top-2 motion-reduce:animate-none dark:border-aib-border-dark dark:bg-aib-surface-dark"
          >
            <PhoneIcon name="success" className="size-5.5" />
            {toast.text}
          </p>
        ) : null}
        {taken > 0 ? (
          <span key={`taken-${taken}`} className="sr-only">
            {copy.taken}
          </span>
        ) : null}
      </div>
    </PhoneFrame>
  )
}
