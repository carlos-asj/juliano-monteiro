import { useState, useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
export default function AreaCard({ title, text, images }) {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setI(n => (n + 1) % images.length), 3500)
    return () => clearInterval(id)
  }, [images.length, reduce])
  return (
    <article className="card">
      <AnimatePresence initial={false}>
        <motion.img key={images[i]} src={images[i]} alt="" className="bg"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} />
      </AnimatePresence>
      <div className="content"><h2>{title}</h2><p>{text}</p></div>
    </article>
  )
}
