import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { pageMark } from '../utils/meta'

/**
 * Lightweight startup mark. It uses the existing palette and typography and
 * shows the word for the page that was opened.
 */
export default function Preloader() {
  const { pathname } = useLocation()
  const [show, setShow] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 700)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      {show && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center bg-[#060a1a] pointer-events-none"
          aria-hidden="true"
        >
          <div className="text-center">
            <p className="text-3xl sm:text-5xl font-extrabold tracking-[0.35em] bg-gradient-to-r from-orange-300 via-white to-sky-300 bg-clip-text text-transparent">
              {pageMark(pathname)}
            </p>
            <div className="mt-5 h-0.5 w-40 mx-auto bg-white/10 overflow-hidden rounded-full">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1.1, ease: 'linear' }}
                className="h-full w-1/2 bg-gradient-to-r from-orange-400 to-sky-400"
              />
            </div>
          </div>
        </div>
      )}
    </>
  )
}
