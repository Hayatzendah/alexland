import { motion } from 'framer-motion';
import { useShouldAnimate } from '@hooks/useReducedMotion';

const AnimatedSection = ({
  children,
  variant = 'fadeIn',
  delay = 0,
  className = '',
  ...props
}) => {
  const shouldAnimate = useShouldAnimate();

  // If animations disabled, render plain div
  if (!shouldAnimate) {
    return <div className={className} {...props}>{children}</div>;
  }

  const variants = {
    fadeIn: {
      hidden: { opacity: 0 },
      visible: { opacity: 1 },
    },
    slideUp: {
      hidden: { opacity: 0, y: 50 },
      visible: { opacity: 1, y: 0 },
    },
    slideLeft: {
      hidden: { opacity: 0, x: -50 },
      visible: { opacity: 1, x: 0 },
    },
    slideRight: {
      hidden: { opacity: 0, x: 50 },
      visible: { opacity: 1, x: 0 },
    },
    scaleIn: {
      hidden: { opacity: 0, scale: 0.8 },
      visible: { opacity: 1, scale: 1 },
    },
  };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      variants={variants[variant]}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;
