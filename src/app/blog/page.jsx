import Link from "next/link";

export default function BlogPage() {
  return (
    <div className="max-w-3xl mx-auto mt-10 px-6">
      {/* Title */}
      <h1 className="text-4xl font-bold text-blue-900 mb-6">Blogs Page</h1>

      {/* Blog List */}
      <div className="space-y-4">
        <Link
          href="/blog/1"
          className="block bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition"
        >
          Blog 1
        </Link>

        <Link
          href="/blog/2"
          className="block bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition"
        >
          Blog 2
        </Link>

        <Link
          href="/blog/3"
          className="block bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition"
        >
          Blog 3
        </Link>
      </div>
    </div>
  );
}
