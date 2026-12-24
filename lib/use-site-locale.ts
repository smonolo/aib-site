'use client'

import { createContext, useContext } from 'react'
import type { AibLocale } from '@/lib/locale'

export const SiteLocaleContext = createContext<AibLocale>('it')

export function useSiteLocale(): AibLocale {
  return useContext(SiteLocaleContext)
}
