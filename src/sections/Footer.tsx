export default function Footer() {
  return (
    <footer
      style={{
        padding: '3rem 5vw',
        borderTop: '1px solid var(--border-c)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1.5rem',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--ff-sans)',
          fontSize: '0.85rem',
          fontWeight: 800,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'var(--parch)',
        }}
      >
        Claude<b style={{ color: 'var(--amber)' }}>With</b>Coffee
      </div>
      <ul
        style={{
          display: 'flex',
          gap: '2rem',
          listStyle: 'none',
        }}
      >
        {['Story', 'Space', 'Community'].map((label) => (
          <li key={label}>
            <a
              href={`#${label.toLowerCase()}`}
              style={{
                fontFamily: 'var(--ff-sans)',
                fontSize: '0.65rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--parch)',
                opacity: 0.3,
                textDecoration: 'none',
                transition: 'opacity 0.2s',
              }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.opacity = '0.8')}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.opacity = '0.3')}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
      <p
        style={{
          fontFamily: 'var(--ff-sans)',
          fontSize: '0.65rem',
          letterSpacing: '0.1em',
          color: 'var(--parch)',
          opacity: 0.25,
        }}
      >
        © 2024 ClaudeWithCoffee · Bangalore, India
      </p>
    </footer>
  );
}
