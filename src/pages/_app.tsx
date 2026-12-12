import '@/styles/globals.css'

import { MotionConfig } from 'framer-motion'
import { Plus_Jakarta_Sans } from 'next/font/google'
import Head from 'next/head'

import Navbar from '@/components/Navbar'
import IntroContextProvider from '@/contexts/introContext'
import { ThemeProvider } from '@/contexts/themeContext'

import type { AppProps } from 'next/app'
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ['latin'] })

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Mahmoud Shawa&apos;s Portfolio</title>
        <meta
          name="description"
          content="Mahmoud Shawa is a Fullstack Engineer building human-in-the-loop AI products. 2x Founding Engineer with an exit"
        />
      </Head>
      <ThemeProvider>
        <IntroContextProvider>
          <MotionConfig reducedMotion="user">
            <Navbar />
            <main className={`mx-4 pt-16 ${plusJakartaSans.className}`}>
              <Component {...pageProps} />
            </main>
          </MotionConfig>
        </IntroContextProvider>
      </ThemeProvider>
    </>
  )
}
