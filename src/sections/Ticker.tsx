const items = [
  'Work', 'Build', 'Connect', 'Ship', 'Create', 'Vibe Code',
  'Collaborate', 'Grow', 'Think Deep', 'Fuel Up',
];

export default function Ticker() {
  const track = [...items, ...items, ...items, ...items];
  return (
    <div
      className="ticker"
      style={{
        padding: '1.1rem 0',
        background: 'transparent',
        borderTop: '1px solid var(--border-c)',
        borderBottom: '1px solid var(--border-c)',
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        position: 'relative',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '120px',
          height: '100%',
          zIndex: 2,
          pointerEvents: 'none',
          background: 'linear-gradient(to right, var(--ink), transparent)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '120px',
          height: '100%',
          zIndex: 2,
          pointerEvents: 'none',
          background: 'linear-gradient(to left, var(--ink), transparent)',
        }}
      />
      <div
        style={{
          display: 'inline-flex',
          animation: 'ticker 28s linear infinite',
        }}
      >
        {track.map((item, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center' }}>
            <span
              style={{
                fontFamily: 'var(--ff-sans)',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: 'var(--amber)',
                padding: '0 2.5rem',
                opacity: 0.7,
              }}
            >
              {item}
            </span>
            <span style={{ color: 'rgba(244,236,216,.2)', padding: '0 0.5rem' }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
