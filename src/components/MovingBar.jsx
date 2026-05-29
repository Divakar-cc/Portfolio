import { motion, useScroll, useTransform } from 'framer-motion'

export default function MovingBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <div className="moving-bar-track">
      <motion.div className="moving-bar-thumb" style={{ scaleX }} />
    </div>
  )
}
