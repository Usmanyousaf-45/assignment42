export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center bg-gray-100 text-gray-800">
      <header className="mb-8">
        <h1 className="text-4xl font-bold">🌟 Welcome to My Website</h1>
      </header>

      <section className="max-w-2xl text-center">
        <p className="text-lg mb-6">
          This is a clean and simple homepage built with Next.js and Tailwind CSS.
          Explore and enjoy the minimal design.
        </p>

        <nav className="flex gap-4 justify-center">
          <a
            href="/about"
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            About
          </a>
          <a
            href="/contact"
            className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Contact
          </a>
        </nav>
      </section>
    </main>
  );
}
