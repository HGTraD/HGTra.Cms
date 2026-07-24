export default function Background() {
  return (
    <>
      <div className="fixed inset-0 -z-50 background-gradient" />
      <div className="fixed inset-0 -z-40 background-dots" />
      <div className="fixed inset-0 -z-30 background-glow" />

      <div className="fixed inset-0 -z-20 overflow-hidden">
        <div className="background-cloud cloud1" />
        <div className="background-cloud cloud2" />
        <div className="background-cloud cloud3" />
      </div>

      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <span className="petal p1">✦</span>
        <span className="petal p2">✦</span>
        <span className="petal p3">✦</span>
        <span className="petal p4">✦</span>
        <span className="petal p5">✦</span>
        <span className="petal p6">✦</span>
      </div>
    </>
  );
}