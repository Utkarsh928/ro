import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-[70vh] flex items-center justify-center text-white"
        style={{ backgroundImage: "url('/images/hero-banner.jpg')" }}
      >
        <div className="bg-black bg-opacity-50 p-8 rounded-lg text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Pure & Safe RO Water Solutions
          </h1>
          <p className="text-lg mb-6">
            High-quality RO purifiers and professional services for your home
            & office.
          </p>
          <a
            href="/products"
            className="bg-blue-600 px-6 py-3 rounded text-white hover:bg-blue-700"
          >
            Explore Products
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section className="p-12 text-center bg-gray-50">
        <h2 className="text-3xl font-bold mb-8">Why Choose Us?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 shadow rounded bg-white">
            <h3 className="text-xl font-semibold mb-2">Trusted Quality</h3>
            <p className="text-gray-600">
              We provide certified RO purifiers with 1-year warranty.
            </p>
          </div>
          <div className="p-6 shadow rounded bg-white">
            <h3 className="text-xl font-semibold mb-2">Affordable Pricing</h3>
            <p className="text-gray-600">
              Best value in the market with transparent pricing.
            </p>
          </div>
          <div className="p-6 shadow rounded bg-white">
            <h3 className="text-xl font-semibold mb-2">24/7 Support</h3>
            <p className="text-gray-600">
              Our team is always available for installation & repair.
            </p>
          </div>
        </div>
      </section>

      {/* Call To Action Section */}
      <section className="bg-blue-600 text-white text-center py-12">
        <h2 className="text-3xl font-bold mb-4">Need RO Service?</h2>
        <p className="mb-6">
          Book your installation, repair, or AMC service today!
        </p>
        <a
          href="/services"
          className="bg-white text-blue-600 px-6 py-3 rounded font-semibold hover:bg-gray-200"
        >
          Book Service
        </a>
      </section>

      <Footer />
    </div>
  );
}
