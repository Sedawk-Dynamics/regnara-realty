


import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-white text-gray-900">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-5 bg-white shadow-sm sticky top-0 z-50">
        <h1 className="text-3xl font-bold text-green-700">Kopahi</h1>

        <div className="hidden md:flex gap-8 font-medium">
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <button className="bg-green-700 hover:bg-green-800 text-white px-5 py-2 rounded-lg">
          Login
        </button>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-r from-green-50 to-white px-8 py-28">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          <div>
            <p className="text-green-700 font-semibold mb-4">
              Trusted Agri Marketplace
            </p>

            <h1 className="text-5xl font-bold leading-tight">
              Authentic Products From North East India
            </h1>

            <p className="mt-6 text-gray-600 text-lg leading-8">
              Premium GI Tagged agricultural, organic and traditional
              products sourced directly from verified farmers and vendors.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800">
                Shop Now
              </button>

              <button className="border border-green-700 text-green-700 px-6 py-3 rounded-lg hover:bg-green-50">
                Become Vendor
              </button>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
              alt="farmer"
              className="rounded-2xl shadow-xl h-[420px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 bg-green-700 text-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 text-center gap-8 px-8">
          <div>
            <h2 className="text-3xl font-bold">500+</h2>
            <p>Farmers Connected</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold">120+</h2>
            <p>Products</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold">30+</h2>
            <p>Cities Served</p>
          </div>
          <div>
            <h2 className="text-3xl font-bold">1000+</h2>
            <p>Customers</p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-12">
          Explore Categories
        </h2>

        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {["Tea", "Spices", "Organic Rice", "Honey"].map((item, i) => (
            <div
              key={i}
              className="p-10 rounded-2xl border hover:shadow-xl text-center transition"
            >
              <h3 className="text-xl font-semibold">{item}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="py-20 bg-gray-50 px-8">
        <h2 className="text-4xl font-bold text-center mb-12">
          Featured Products
        </h2>

        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {[
            "Assam Tea",
            "Black Rice",
            "Wild Honey",
            "Turmeric",
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-5 shadow hover:shadow-xl transition"
            >
              <img
                src="https://images.unsplash.com/photo-1502741338009-cac2772e18bc"
                className="h-44 w-full object-cover rounded-xl"
              />

              <h3 className="mt-4 font-semibold text-lg">{item}</h3>

              <p className="text-green-700 font-bold mt-2">₹499</p>

              <button className="mt-4 w-full bg-green-700 text-white py-2 rounded-lg hover:bg-green-800">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-12">
          Why Choose Kopahi?
        </h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto text-center">
          <div className="p-8 rounded-xl border">
            <h3 className="text-xl font-semibold mb-3">Direct from Farmers</h3>
            <p className="text-gray-600">
              Transparent sourcing and fair pricing.
            </p>
          </div>

          <div className="p-8 rounded-xl border">
            <h3 className="text-xl font-semibold mb-3">GI Tagged Quality</h3>
            <p className="text-gray-600">
              Authentic premium regional products.
            </p>
          </div>

          <div className="p-8 rounded-xl border">
            <h3 className="text-xl font-semibold mb-3">Nationwide Delivery</h3>
            <p className="text-gray-600">
              Reliable and fast shipping service.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-green-700 text-white text-center px-8">
        <h2 className="text-4xl font-bold mb-4">
          Join as Vendor or Farmer Today
        </h2>

        <p className="mb-8">
          Grow your business with Kopahi marketplace.
        </p>

        <button className="bg-white text-green-700 px-6 py-3 rounded-lg font-semibold">
          Get Started
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white text-center py-8">
        <p>© 2026 Kopahi. All Rights Reserved.</p>
      </footer>
    </main>
  );
}