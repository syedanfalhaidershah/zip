import Image from "next/image";

export default function HomePage() {
  return (
    <section className="space-y-12 text-center">
      {/* Hero */}
      <div className="space-y-4">
        <h2 className="text-5xl font-extrabold text-amber-900">
          Welcome to BookNest
        </h2>
        <p className="text-lg text-gray-700">
          Explore thousands of books across all genres and categories.
        </p>
      </div>

      {/* Image */}
      <div className="flex justify-center">
        <Image
          src="/anfal.jpg"
          alt="Books"
          width={700}
          height={400}
          className="rounded-2xl shadow-lg border-4 border-amber-700"
          priority
        />
      </div>

      {/* Highlights */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="bg-amber-100 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-amber-900">Bestsellers</h3>
          <p className="mt-2 text-gray-700">Top trending books for all readers.</p>
        </div>
        <div className="bg-amber-100 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-amber-900">New Arrivals</h3>
          <p className="mt-2 text-gray-700">Fresh stories hot off the press.</p>
        </div>
        <div className="bg-amber-100 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-amber-900">Discounts</h3>
          <p className="mt-2 text-gray-700">Great deals on your favorite books.</p>
        </div>
      </div>
    </section>
  );
}
