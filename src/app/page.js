export default function Home() {
  return (
    <div className="px-6 mt-10 max-w-4xl mx-auto">

      {/* Title */}
      <h1 className="text-blue-900 text-4xl font-extrabold mb-4">
        Welcome to Next Store
      </h1>

      {/* Description Card */}
      <div className="bg-white shadow-lg rounded-lg p-6">
        <p className="text-gray-700 leading-7">
          Welcome to our Next Store 🚀  
          Here you can explore modern products, fast performance, and a clean shopping experience.
          We build this app using Next.js and Tailwind CSS to give you the best UI/UX experience.
        </p>
      </div>

    </div>
  );
}