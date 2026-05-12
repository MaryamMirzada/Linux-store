import products from "@/app/data/product";

export default async function Page({ params }) {
  const { id } = await params;

  const product = products.find((item) => item.id.toString() === id);

  if (!product) {
    return <p className="text-red-500">Product not found</p>;
  }

  return (
    <div className="max-w-md mx-auto mt-10 bg-white shadow-lg rounded-xl p-5 text-center">
      {/* Image */}
      <div className="flex justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-40 h-40 object-cover rounded-lg"
        />
      </div>

      {/* Title + Category */}
      <div className="flex justify-center gap-3 mt-4">
        <h1 className="text-blue-900 text-2xl font-bold">{product.name}</h1>
        <span className="text-gray-500 text-sm">{product.category}</span>
      </div>

      {/* Description */}
      <p className="mt-3 text-gray-700 text-sm">{product.description}</p>
    </div>
  );
}

// export default async function Page({ params }) {
//   const { id } = await params;

//   const product = products.find((item) => item.id.toString() === id);

//   if (!product) {
//     return (
//       <div>
//         <h1>Product not found</h1>
//       </div>
//     );
//   }

//   return (
//     <div>
//       <img
//         src={product.image}
//         alt={product.name}
//         className="w-40 h-48 object-cover"
//         style={{ width: "100px", height: "90px" }}
//       />

//       <p>{product.description}</p>
//     </div>
//   );
// }
