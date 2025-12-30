import { motion } from 'framer-motion';
import { useShouldAnimate } from '@hooks/useReducedMotion';

const AnimatedCard = ({ children, className = '', delay = 0 }) => {
  const shouldAnimate = useShouldAnimate();

  // If animations disabled, render plain div
  if (!shouldAnimate) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      whileHover={{
        y: -8,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedCard;
