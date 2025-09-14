import React from 'react';
import bottleImg from '../../assets/Bottle.png';
import styles from './Bottle.module.scss';

interface BottleProps {
  botRef: React.RefObject<HTMLImageElement | null>;
  center: { cx: number; cy: number };
  radius: number;
}

const Bottle = ({ botRef, center, radius }: BottleProps) => {
  return (
    <img
      ref={botRef}
      src={bottleImg}
      alt="bottle"
      className={styles.bottle}
      style={{
        left: center.cx + 'px',
        top: center.cy + 'px',
        width: radius * 0.5,
      }}
    />
  );
};

export default Bottle;
