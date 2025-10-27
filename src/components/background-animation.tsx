'use client';

export function BackgroundAnimation() {
  return (
    <div className="fixed top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: 'radial-gradient(circle at 25% 30%, hsl(var(--primary) / 0.1), transparent 40%), radial-gradient(circle at 75% 70%, hsl(var(--accent) / 0.1), transparent 40%)',
        }}
      ></div>
      <svg
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="wavy-lines"
            x="0"
            y="0"
            width="100"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 50 Q 25 25, 50 50 T 100 50"
              stroke="hsl(var(--primary) / 0.05)"
              fill="none"
              strokeWidth="2"
            />
            <path
              d="M0 60 Q 25 35, 50 60 T 100 60"
              stroke="hsl(var(--primary) / 0.05)"
              fill="none"
              strokeWidth="1"
            />
             <path
              d="M0 40 Q 25 65, 50 40 T 100 40"
              stroke="hsl(var(--primary) / 0.05)"
              fill="none"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#wavy-lines)" />
      </svg>
    </div>
  );
}
