export const metadata = {
  title: "About Page",
  description: "It is all description",
};

export default function About() {
  return (
    <div className="max-w-3xl mx-auto mt-10 px-6">
      {/* Title */}
      <h1 className="text-4xl font-bold text-blue-900 mb-4">About</h1>

      {/* Content Card */}
      <div className="bg-white shadow-lg rounded-lg p-6">
        <p className="text-gray-700 leading-7">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Necessitatibus corrupti laboriosam voluptates quo repudiandae ab ea
          quae. Officiis praesentium placeat doloremque. Neque animi placeat
          reiciendis quidem eius in, repudiandae eveniet!
        </p>
      </div>
    </div>
  );
}
