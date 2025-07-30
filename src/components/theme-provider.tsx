'use client'

import * as React from 'react'
import { ThemeProvider as NextThemesProvider } from 'next-themes'


type ThemeProviderProps = React.PropsWithChildren<Record<string, unknown>>;

export function ThemeProvider(props: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{props.children}</NextThemesProvider>;
}
