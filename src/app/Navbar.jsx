import Link from "next/link";

export default function Navbar() {
  return (
    <div className="flex items-center justify-between px-6 py-4 shadow-md bg-white">
      {/* Logo */}
      <div className="text-xl font-bold">Linux</div>

      {/* Links */}
      <nav className="flex gap-6 text-gray-700 font-medium">
        <Link className="hover:text-blue-500" href="/">
          Home
        </Link>
        <Link className="hover:text-blue-500" href="/about">
          About
        </Link>
        <Link className="hover:text-blue-500" href="/contact">
          Contact
        </Link>
        <Link className="hover:text-blue-500" href="/blog">
          Blog
        </Link>
        <Link className="hover:text-blue-500" href="/product">
          Product
        </Link>
      </nav>
    </div>
  );
}
