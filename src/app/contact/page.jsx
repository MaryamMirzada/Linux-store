export const metadata = {
  title: "Contact Page",
  description: "It is about contact of people",
};

export default function Contact() {
  return (
    <main className="max-w-3xl mx-auto mt-10 px-6">
      {/* Title */}
      <h1 className="text-4xl font-bold text-blue-900 mb-4">Contact Page</h1>

      {/* Content */}
      <div className="bg-white shadow-lg rounded-lg p-6">
        <p className="text-gray-700 leading-7 mb-4">
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Corrupti,
          beatae vitae! Quod accusantium, rem assumenda voluptatum aut officiis
          nam molestiae excepturi porro animi, cum, ex voluptas blanditiis
          mollitia eligendi molestias!
        </p>

        <button className="bg-blue-800 text-white px-4 py-2 rounded-lg hover:bg-blue-900 transition">
          About
        </button>
      </div>
    </main>
  );
}
