export default function Logo({ size = 'md' }) {
  const scale = size === 'lg' ? 1.6 : size === 'sm' ? 0.7 : 1;
  const fontSize = Math.round(28 * scale);
  const iconSize = Math.round(36 * scale);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: `${Math.round(10 * scale)}px` }}>
      {/* Icon mark */}
      <div style={{
        width: `${iconSize}px`,
        height: `${iconSize}px`,
        background: 'linear-gradient(135deg, #ffd700 0%, #ccac00 100%)',
        borderRadius: `${Math.round(8 * scale)}px`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        flexShrink: 0,
      }}>
        <svg width={Math.round(22 * scale)} height={Math.round(22 * scale)} viewBox="0 0 22 22" fill="none">
          {/* Gold C shape */}
          <path d="M15 5.5A7 7 0 1 0 15 16.5" stroke="#0a0a0a" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
          {/* Green arrow pointing right inside */}
          <path d="M10 11 L14 11 M12.5 9 L14 11 L12.5 13" stroke="#00e676" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      {/* Wordmark */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '1px' }}>
        <span style={{
          fontSize: `${fontSize}px`,
          fontWeight: '900',
          color: '#ffd700',
          letterSpacing: '-0.5px',
          lineHeight: 1,
        }}>CASH</span>
        <span style={{
          fontSize: `${fontSize}px`,
          fontWeight: '900',
          color: '#00e676',
          letterSpacing: '-0.5px',
          lineHeight: 1,
        }}>ORA</span>
      </div>
    </div>
  );
}
