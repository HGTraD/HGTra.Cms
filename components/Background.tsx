export default function Background() {
  return (
    <>
      {/* Gradient */}
      <div className="fixed inset-0 -z-50 background-gradient" />

      {/* Chấm bi */}
      <div className="fixed inset-0 -z-40 background-dots" />

      {/* Ngôi sao */}
      <div className="fixed inset-0 -z-30 overflow-hidden pointer-events-none">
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