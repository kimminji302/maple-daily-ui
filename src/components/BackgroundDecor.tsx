function Cloud({
  top,
  scale,
  duration,
  delay,
}: {
  top: string;
  scale: number;
  duration: number;
  delay: number;
}) {
  return (
    <div
      className="absolute animate-float-cloud opacity-90"
      style={{
        top,
        transform: `scale(${scale})`,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
      }}
    >
      <svg width="120" height="60" viewBox="0 0 120 60">
        <ellipse cx="30" cy="38" rx="28" ry="18" fill="white" />
        <ellipse cx="62" cy="28" rx="34" ry="24" fill="white" />
        <ellipse cx="95" cy="40" rx="24" ry="16" fill="white" />
      </svg>
    </div>
  );
}

export function BackgroundDecor() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
      <div className="absolute inset-0 bg-gradient-to-b from-maple-sky to-sky-100" />
      <Cloud top="6%" scale={0.8} duration={38} delay={0} />
      <Cloud top="18%" scale={1.1} duration={52} delay={-20} />
      <Cloud top="32%" scale={0.6} duration={30} delay={-8} />
    </div>
  );
}
