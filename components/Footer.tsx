export default function Footer() {
  return (
    <footer className="mt-16 border-t border-pink-100 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-6 py-10 text-center">
        <h3 className="text-3xl font-black">
          <span className="text-blue-500">HG</span>
          <span className="text-pink-500">Tra</span>
        </h3>

        <p className="text-gray-500">
          Commission ◈ Chibi ◈ Design ◈ Merchandise
        </p>

        <p className="text-sm text-gray-400">
          © 2026 HGTra Commission. All rights reserved.
        </p>
      </div>
    </footer>
  );
}