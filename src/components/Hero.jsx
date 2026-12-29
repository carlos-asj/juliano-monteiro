import { motion, MotionConfig } from 'motion/react'

const ease = [0.22, 1, 0.36, 1]

const Line = ({ delay, children }) => (
  <span className='line'>
    <motion.span initial={{ y: '130%'}}
      animate={{ y: 0}}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.span>
  </span>
)

const fade = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease }
})

export default function Hero() {
  return (
    <MotionConfig reduceMotion="user">
      <section id="inicio" className="full">
        <video className="bg" src="/videos/video1.mp4" poster="/images/poster.png" autoPlay muted loop playsInline />
        <div className="content">
          <h1>
            <Line delay={0.2}>Imagens para</Line>
            <Line delay={0.35}>quem está em</Line>
            <Line delay={0.50}>
              <span className='mark'>
                movimento.
                <motion.i
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, delay: 1.4, ease }}
                />
              </span>
            </Line>
          </h1>
          <motion.p {...fade(1.1)}>Fotografia comercial, esportiva e de estilo de vida.</motion.p>
          <motion.div {...fade(1.35)}>
            <a className='btn' href="#trabalhos">Ver trabalhos</a>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}
