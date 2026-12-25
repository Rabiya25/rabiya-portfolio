import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { InteractiveEffects } from '@/components/interactive-effects'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
 title: 'Rabiya Basri — Software Engineer & XR Developer',
 description: 'Portfolio of Rabiya Basri, Software Engineer and XR Developer. Selected work in C#/.NET, Unity, spatial computing, interactive systems and 3D visualization.',
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#f5f4ef' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="en" className={`${geistSans.variable} ${geistMono.variable} bg-background`}><body className="font-sans antialiased"><InteractiveEffects/>{children}{process.env.NODE_ENV === 'production' && <Analytics/>}</body></html>
}
