import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'
import { ClientProviders } from '../components/ClientProviders'

export const metadata: Metadata = {
  title: 'Fortune Cipher - Privacy-Preserving Predictions',
  description: 'Predict the future with complete privacy using FHE technology',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Script
          src="https://cdn.zama.org/relayer-sdk-js/0.3.0-5/relayer-sdk-js.umd.cjs"
          strategy="beforeInteractive"
        />
        <ClientProviders>
          {children}
        </ClientProviders>
      </body>
    </html>
  )
}
