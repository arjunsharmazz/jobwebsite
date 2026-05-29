import clsx from 'clsx';
import { motion } from 'framer-motion';

export function Card({ className, children, hoverEffect = false, ...props }) {
  if (hoverEffect) {
    return (
      <motion.div
        whileHover={{ y: -8, scale: 1.01, rotateX: 1.5, rotateY: -1.5 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className={clsx(
          'rounded-[32px] border border-white/85 bg-white/75 backdrop-blur-xl shadow-soft card-3d select-none',
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div
      className={clsx(
        'rounded-[32px] border border-white/85 bg-white/75 backdrop-blur-xl shadow-soft',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
