interface CoreValueVisualProps {
  id: 'plan' | 'structure' | 'deals';
}

export function CoreValueVisual({ id }: CoreValueVisualProps) {
  if (id === 'plan') {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E6D5CE] bg-[#F3E6E1]">
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full"
          role="img"
          aria-label="Minimal architectural grid representing financial planification and input leverage"
        >
          <rect width="400" height="300" fill="#F3E6E1" />
          <line x1="60" y1="40" x2="60" y2="260" stroke="#DEC9C0" strokeWidth="1" />
          <line x1="160" y1="40" x2="160" y2="260" stroke="#DEC9C0" strokeWidth="1" />
          <line x1="260" y1="40" x2="260" y2="260" stroke="#DEC9C0" strokeWidth="1" />
          <line x1="340" y1="40" x2="340" y2="260" stroke="#DEC9C0" strokeWidth="1" />
          <line x1="40" y1="90" x2="360" y2="90" stroke="#DEC9C0" strokeWidth="1" />
          <line x1="40" y1="150" x2="360" y2="150" stroke="#DEC9C0" strokeWidth="1" />
          <line x1="40" y1="210" x2="360" y2="210" stroke="#DEC9C0" strokeWidth="1" />
          {/* Focused Input -> Output Geometric Progression */}
          <rect x="60" y="90" width="100" height="60" fill="#FFFFFF" stroke="#231F1E" strokeWidth="1" />
          <rect x="160" y="150" width="100" height="60" fill="#231F1E" />
          <rect x="260" y="90" width="80" height="120" fill="#D59170" fillOpacity="0.22" stroke="#D59170" strokeWidth="1" />
          <line x1="60" y1="210" x2="340" y2="90" stroke="#231F1E" strokeWidth="1.25" />
          <circle cx="340" cy="90" r="4" fill="#231F1E" />
        </svg>
      </div>
    );
  }

  if (id === 'structure') {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E6D5CE] bg-[#F3E6E1]">
        <svg
          viewBox="0 0 400 300"
          className="h-full w-full"
          role="img"
          aria-label="Minimal architectural colonnade representing internal company structure"
        >
          <rect width="400" height="300" fill="#F3E6E1" />
          <rect x="52" y="56" width="296" height="188" fill="#FAF3F1" stroke="#DEC9C0" strokeWidth="1" />
          <rect x="76" y="76" width="52" height="148" fill="#231F1E" />
          <rect x="148" y="76" width="52" height="148" fill="#FFFFFF" stroke="#231F1E" strokeWidth="1" />
          <rect x="220" y="76" width="52" height="148" fill="#FFFFFF" stroke="#231F1E" strokeWidth="1" />
          <rect x="292" y="76" width="32" height="148" fill="#D59170" fillOpacity="0.3" stroke="#D59170" strokeWidth="1" />
          <line x1="52" y1="76" x2="348" y2="76" stroke="#231F1E" strokeWidth="1.25" />
          <line x1="52" y1="224" x2="348" y2="224" stroke="#231F1E" strokeWidth="1.25" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E6D5CE] bg-[#F3E6E1]">
      <svg
        viewBox="0 0 400 300"
        className="h-full w-full"
        role="img"
        aria-label="Minimal geometric alignment representing authority positioning and closed deals"
      >
        <rect width="400" height="300" fill="#F3E6E1" />
        <circle cx="165" cy="150" r="78" fill="none" stroke="#231F1E" strokeWidth="1.25" />
        <circle cx="235" cy="150" r="78" fill="#231F1E" fillOpacity="0.06" stroke="#D59170" strokeWidth="1.25" />
        <line x1="60" y1="150" x2="340" y2="150" stroke="#231F1E" strokeWidth="1" strokeDasharray="3 3" />
        <rect x="193" y="143" width="14" height="14" fill="#231F1E" />
      </svg>
    </div>
  );
}
