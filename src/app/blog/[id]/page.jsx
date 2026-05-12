export default function Page({ params }) {
  return (
    <div className="max-w-3xl mx-auto mt-10 px-6">
      <h1 className="text-4xl font-bold text-blue-900 mb-4">Blog Page</h1>

      <div className="bg-white shadow-lg rounded-lg p-6">
        <p className="text-gray-700 text-lg">
          Blog ID: <span className="font-bold">{params.id}</span>
        </p>
      </div>
    </div>
  );
}
