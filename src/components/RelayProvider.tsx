'use client'

import React from 'react'
import { RelayEnvironmentProvider } from 'react-relay'
import { RelayEnvironment } from '@/lib/relay/environment'

export default function RelayProvider({ children }: { children: React.ReactNode }) {
  return (
    <RelayEnvironmentProvider environment={RelayEnvironment}>
      {children}
    </RelayEnvironmentProvider>
  )
}
