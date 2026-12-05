import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-20 text-center bg-[#FFE3EC] text-[#593A48]">
      <h1 className="font-serif text-4xl font-bold text-[#C83D68] mb-3">404</h1>
      <p className="text-sm text-[#593A48]/80 mb-6">
        页面未找到 / Page Not Found
      </p>
      <Link
        href="/"
        className="px-6 py-3 rounded-full bg-[#F05C88] text-white text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#E24E79] transition-colors"
      >
        返回首页 / Back Home
      </Link>
    </main>
  );
}
