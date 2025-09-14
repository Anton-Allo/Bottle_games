import styles from './Avatar.module.scss';
import { motion } from 'framer-motion';
import type { FC } from 'react';

type AvatarProps = {
  spinning: boolean;
  showKiss: boolean;
  setActiveIndex: (i: number) => void;
  isActive: boolean;
  center: { cx: number; cy: number };
  isFlying: boolean;
  currentAvatar: {
    src: string;
    x: number;
    y: number;
    size: number;
  };
  a: {
    src: string;
    x: number;
    y: number;
    size: number;
  };
  i: number;
  activeIndex: number;
};

const Avatar: FC<AvatarProps> = ({
  spinning,
  showKiss,
  setActiveIndex,
  isActive,
  a,
  i,
  isFlying,
  center,
  activeIndex,
  currentAvatar,
}) => {
  return (
    <motion.div
      key={i}
      onClick={() => !spinning && !showKiss && setActiveIndex(i)}
      className={styles.avatar}
      style={{
        left: `${a.x}px`,
        top: `${a.y}px`,
        width: `${a.size}px`,
        height: `${a.size}px`,
        transform: `translateX(-${a.size / 2 + 2}px)`,
        zIndex: 20,
        border: isActive ? '4px solid #FFD24D' : '4px solid #111',
      }}
      animate={{
        left: isFlying
          ? i === activeIndex
            ? center.cx - 80
            : center.cx + 80
          : currentAvatar.x,
        top: isFlying ? center.cy : currentAvatar.y,
        transform: `translate(-${a.size / 2}px, -${a.size / 2}px)`,
        scale: isFlying ? 1.6 : 1,
      }}
      transition={{ duration: 0.7 }}
    >
      <img
        src={a.src}
        alt={`p${i}`}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    </motion.div>
  );
};

export default Avatar;
