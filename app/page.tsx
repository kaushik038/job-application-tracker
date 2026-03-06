import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen gap-6">
      <h1 className="text-3xl font-bold">Job Tracker</h1>

      <div className="flex gap-4">
        <Link href="/dashboard">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition shadow-md">
            Find Jobs
          </button>
        </Link>

        <Link href="/appliedJob">
          <button className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition">
            Applied Jobs
          </button>
        </Link>
      </div>
    </div>
  );
}
