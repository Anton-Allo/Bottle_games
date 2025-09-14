import React from 'react';
import styles from './Timer.module.scss';

interface TimerProps {
  countdown: number | null;
}

interface TimerPosition {
  cx: number;
  cy: number;
}

const Timer = ({
  countdown,
  center,
}: TimerProps & { center: TimerPosition }) => {
  if (countdown === null) return null;
  const style = {
    '--bottle-cx': center.cx + 'px',
    '--bottle-cy': center.cy + 'px',
  } as React.CSSProperties;
  return (
    <div className={styles.timer} style={style}>
      {countdown}
    </div>
  );
};

export default Timer;
