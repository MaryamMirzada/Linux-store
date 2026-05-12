import Link from "next/link";
import products from "../data/product.js";

export default function Product() {
  return (
    <div className="max-w-4xl mx-auto mt-10 px-6">
      {/* Title */}
      <h1 className="text-4xl font-bold text-blue-900 mb-6">Product Store</h1>

      {/* Product List */}
      <div className="space-y-3">
        {products.map((item) => (
          <Link
            key={item.id}
            href={`/product/${item.id}`}
            className="block bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition"
          >
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
