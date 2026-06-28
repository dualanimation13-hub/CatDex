import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-4">404</h1>
      <h2 className="text-2xl font-bold text-white mb-2">Cat Not Found</h2>
      <p className="text-gray-400 mb-8 max-w-md">
        The page you are looking for has wandered off and cannot be found.
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-colors shadow-lg shadow-blue-500/20"
      >
        Return Home
      </Link>
    </div>
  );
}
