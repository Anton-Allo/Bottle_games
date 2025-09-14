import { motion } from 'framer-motion';
import type { FC } from 'react';
import kissImg from '../../assets/Kiss.png';

type KissProps = {
  center: { cx: number; cy: number };
  radius: number;
};

const Kiss: FC<KissProps> = ({ center, radius }) => {
  return (
    <motion.img
      key="kiss"
      src={kissImg}
      alt="kiss"
      initial={{ opacity: 0, scale: 0.3 }}
      animate={{
        opacity: 1,
        scale: 1,
        left: center.cx,
        top: center.cy,
      }}
      exit={{ opacity: 0, scale: 0 }}
      transition={{ duration: 0.35 }}
      style={{
        position: 'absolute',
        transform: 'translate(-50%, -50%)',
        width: radius * 0.2,
        height: radius * 0.2,
        zIndex: 85,
      }}
    />
  );
};

export default Kiss;
