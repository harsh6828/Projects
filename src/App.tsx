function App() {
  return (
    <div className="bg-slate-950 text-white min-h-screen">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 border-b border-slate-800">
        <h1 className="text-3xl font-bold text-cyan-400">
          TravelX
        </h1>

        <ul className="hidden md:flex gap-8 text-lg">
          <li className="hover:text-cyan-400 cursor-pointer">Home</li>
          <li className="hover:text-cyan-400 cursor-pointer">Destinations</li>
          <li className="hover:text-cyan-400 cursor-pointer">Contact</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section
        className="h-[90vh] bg-cover bg-center flex items-center justify-center text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
        }}
      >
        <div className="bg-black/50 p-10 rounded-xl">
          <h1 className="text-6xl font-bold mb-4">
            Explore The World
          </h1>

          <p className="text-xl text-gray-300 mb-6">
            Discover amazing places and unforgettable adventures.
          </p>

          <button className="bg-cyan-500 hover:bg-cyan-600 px-8 py-3 rounded-full text-lg transition">
            Start Journey
          </button>
        </div>
      </section>

      {/* Destinations */}
      <section className="py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-12">
          Popular Destinations
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-slate-900 rounded-xl overflow-hidden hover:scale-105 duration-300">
            <img
              src="https://images.unsplash.com/photo-1518684079-3c830dcef090"
              alt=""
              className="h-60 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="text-2xl font-semibold">Switzerland</h3>
              <p className="text-gray-400 mt-2">
                Beautiful mountains and luxury resorts.
              </p>
            </div>
          </div>

          <div className="bg-slate-900 rounded-xl overflow-hidden hover:scale-105 duration-300">
            <img
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
              alt=""
              className="h-60 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="text-2xl font-semibold">Bali</h3>
              <p className="text-gray-400 mt-2">
                Tropical beaches and stunning sunsets.
              </p>
            </div>
          </div>

          <div className="bg-slate-900 rounded-xl overflow-hidden hover:scale-105 duration-300">
            <img
              src="https://images.unsplash.com/photo-1499856871958-5b9627545d1f"
              alt=""
              className="h-60 w-full object-cover"
            />
            <div className="p-5">
              <h3 className="text-2xl font-semibold">Paris</h3>
              <p className="text-gray-400 mt-2">
                Experience romance and iconic landmarks.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 border-t border-slate-800">
        <p className="text-gray-400">
          © 2026 TravelX. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;