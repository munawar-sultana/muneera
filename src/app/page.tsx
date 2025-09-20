const Home = () => {
  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-gradient-to-r from-blue-900 to-blue-600 text-white">
        <img
          src="/harbour.jpg"
          alt="Harbour Shop"
          className="w-full max-w-md rounded-2xl shadow-2xl mb-6 border-4 border-white"
        />
        <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">
          Welcome to Harbour Shop
        </h1>
        <p className="text-lg max-w-2xl mb-6">
          Discover quality, elegance, and style in every product. Your trusted
          destination for lifestyle and fashion essentials.
        </p>
        <a
          href="#products"
          className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-full shadow hover:bg-gray-200 transition"
        >
          Shop Now
        </a>
      </section>

      {/* Featured Products */}
      <section id="products" className="py-16 px-6">
        <h2 className="text-4xl font-bold text-center text-blue-800 mb-12">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Product 1 */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
            <img
              src="/harbour.jpeg"
              alt="Product 1"
              className="w-full h-60 object-cover rounded-xl mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">Classic Harbour Jacket</h3>
            <p className="text-gray-600 mb-4">
              Stay stylish and warm with our premium harbour jacket.
            </p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Buy Now
            </button>
          </div>

          {/* Product 2 */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
            <img
              src="/harbour.jpeg"
              alt="Product 2"
              className="w-full h-60 object-cover rounded-xl mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">Elegant Handbag</h3>
            <p className="text-gray-600 mb-4">
              Perfect companion for your everyday fashion needs.
            </p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Buy Now
            </button>
          </div>

          {/* Product 3 */}
          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
            <img
              src="/harbour.jpeg"
              alt="Product 3"
              className="w-full h-60 object-cover rounded-xl mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">Harbour Shoes</h3>
            <p className="text-gray-600 mb-4">
              Walk in comfort and style with our latest shoe collection.
            </p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Buy Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="p-6 text-center bg-blue-900 text-white mt-12">
        © 2025 Harbour Shop. All rights reserved.
      </footer>
    </div>
  );
};

export default Home;
