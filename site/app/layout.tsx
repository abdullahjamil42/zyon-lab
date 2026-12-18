import type { Metadata } from 'next'
import './globals.css'
import SiteNav from './SiteNav'
import NavScroll from './NavScroll'
import Handoff from './Handoff'

export const metadata: Metadata = {
  title: 'Zyon Lab | AI agents and web apps',
  metadataBase: new URL('https://zyonlab.com'),
  description:
    'Zyon Lab builds AI agents, voice assistants and web apps for businesses, and stays on after launch.',
}

// Fonts load in the browser, so builds never wait on the network
const fonts =
  'https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono&family=Anton&display=swap'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href={fonts} />
        {/* Apply the saved theme before first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: "var d=document.documentElement;d.dataset.theme='light';try{var t=localStorage.getItem('theme');if(t)d.dataset.theme=t}catch(e){}",
          }}
        />
      </head>
      <body>
        <NavScroll />
        <Handoff />
        <SiteNav />
        {children}
      </body>
    </html>
  )
}
