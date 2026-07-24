export default function Background() {
  return (
    <>
      <div className="fixed inset-0 z-0 background-gradient" />
      <div className="fixed inset-0 z-[1] background-dots" />
      <div className="fixed inset-0 z-[2] background-glow" />

      <div className="fixed inset-0 z-[3] overflow-hidden">
        <div className="background-cloud cloud1" />
        <div className="background-cloud cloud2" />
        <div className="background-cloud cloud3" />
      </div>

      <div className="fixed inset-0 z-[4] overflow-hidden pointer-events-none">
        <span className="petal p1">🌸</span>
        <span className="petal p2">🌸</span>
        <span className="petal p3">🌸</span>
        <span className="petal p4">🌸</span>
        <span className="petal p5">🌸</span>
        <span className="petal p6">🌸</span>
      </div>
    </>
  );
}