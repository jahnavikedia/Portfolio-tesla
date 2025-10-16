import '@/styles/globals.css'
import { Comic_Neue, Orbitron, Gloria_Hallelujah } from 'next/font/google'

const comicNeue = Comic_Neue({
  weight: ['300', '400', '700'],
  subsets: ['latin'],
  variable: '--font-comic'
})

const orbitron = Orbitron({
  weight: ['400', '700', '900'],
  subsets: ['latin'],
  variable: '--font-orbitron'
})

const gloriaHallelujah = Gloria_Hallelujah({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-gloria'
})

export default function App({ Component, pageProps }) {
  return (
    <div className={`${comicNeue.variable} ${orbitron.variable} ${gloriaHallelujah.variable}`}>
      <Component {...pageProps} />
    </div>
  )
}
