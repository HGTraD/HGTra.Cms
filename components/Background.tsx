export default function Background() {
  return (
    <>
      {/* Gradient */}
      <div className="fixed inset-0 -z-50 bg-[linear-gradient(180deg,#9fdfff_0%,#c7f0ff_38%,#eefbff_70%,#ffeaf5_100%)]" />

      {/* Glow pastel */}
      <div className="background-glow fixed inset-0 -z-40" />

      {/* Chấm trắng */}
      <div className="background-dots fixed inset-0 -z-30" />

      {/* Sparkle */}
      <div className="background-sparkles fixed inset-0 -z-20">
        {Array.from({ length: 30 }).map((_, i) => (
          <span
            key={`sparkle-${i}`}
            className="sparkle"
            style={
              {
                "--x": `${Math.random() * 100}%`,
                "--y": `${Math.random() * 100}%`,
                "--delay": `${Math.random() * 8}s`,
                "--duration": `${4 + Math.random() * 5}s`,
                "--size": `${2 + Math.random() * 4}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Floating Particles */}
      <div className="background-particles fixed inset-0 -z-20">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={`particle-${i}`}
            className="particle"
            style={
              {
                "--left": `${Math.random() * 100}%`,
                "--delay": `${Math.random() * 12}s`,
                "--duration": `${18 + Math.random() * 18}s`,
                "--size": `${4 + Math.random() * 8}px`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Clouds */}
      <div className="background-cloud cloud-1" />
      <div className="background-cloud cloud-2" />
      <div className="background-cloud cloud-3" />
      <div className="background-cloud cloud-4" />
    </>
  );
}