import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' })

export const metadata: Metadata = {
 title: 'Rabiya Basri | C#/.NET and Unity Software Engineer',
 description: 'Software engineering portfolio of Rabiya Basri, featuring C#/.NET application development, engineering-data workflows, Unity-based 3D visualization and XR projects.',
}

export const viewport: Viewport = { colorScheme: 'light', themeColor: '#f5f4ef' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="en" className={`${geistSans.variable} ${geistMono.variable} bg-background`}><body className="font-sans antialiased">{children}{process.env.NODE_ENV === 'production' && <Analytics/>}</body></html>
}
