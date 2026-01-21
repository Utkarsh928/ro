import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function AboutPage() {
  return (
    <div>
      <Navbar />
      <main className="p-8 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">About Us</h1>
        <p className="text-gray-700 mb-4">
          We are a trusted provider of RO water purifiers and services. Our
          mission is to deliver pure, safe, and affordable drinking water for
          homes and businesses.
        </p>
        <p className="text-gray-700">
          With years of experience, certified technicians, and premium products,
          we ensure that your family gets the best water quality.
        </p>
      </main>
      <Footer />
    </div>
  );
}
