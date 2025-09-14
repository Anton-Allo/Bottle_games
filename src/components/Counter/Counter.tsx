import './Counter.module.scss';

import kissImg from '../../assets/kiss.png';

interface CounterProps {
  kissCount: number;
}
const Counter = ({ kissCount }: CounterProps) => {
  return (
    <div
      className="counter"
      style={{
        position: 'absolute',
        right: 20,
        top: 20,
        background: 'rgba(255,255,255,0.9)',
        padding: '8px 12px',
        borderRadius: 12,
        fontWeight: 700,
        display: 'flex',
        gap: 8,
        alignItems: 'center',
      }}
    >
      <img src={kissImg} alt="kiss" style={{ width: 20, height: 20 }} />
      {kissCount}
    </div>
  );
};

export default Counter;
