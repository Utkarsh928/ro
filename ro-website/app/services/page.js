import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ServiceCard from "../../components/ServiceCard";

export default function ServicesPage() {
  const services = [
    {
      id: "installation",
      title: "RO Installation",
      price: 499,
      originalPrice: 799,
      description: "Professional installation for all RO models with warranty.",
      features: ["Free Site Survey", "Professional Installation", "1 Year Warranty", "Free Demo"],
      duration: "2-3 Hours",
      icon: "🔧"
    },
    {
      id: "repair",
      title: "RO Repair Service",
      price: 299,
      originalPrice: 499,
      description: "Quick repair for leakage, motor, and filter issues.",
      features: ["Same Day Service", "Genuine Parts", "Free Diagnosis", "6 Month Warranty"],
      duration: "1-2 Hours",
      icon: "🔨"
    },
    {
      id: "maintenance",
      title: "AMC (Annual Maintenance)",
      price: 1999,
      originalPrice: 2999,
      description: "1-year full service & filter replacement package.",
      features: ["4 Free Services", "Filter Replacement", "Priority Support", "Free Pickup/Drop"],
      duration: "1 Year",
      icon: "🛠️"
    },
    {
      id: "filter-change",
      title: "Filter Replacement",
      price: 399,
      originalPrice: 599,
      description: "Complete filter replacement service for all RO models.",
      features: ["Genuine Filters", "Professional Service", "Water Testing", "3 Month Warranty"],
      duration: "30 Minutes",
      icon: "💧"
    },
    {
      id: "water-testing",
      title: "Water Quality Testing",
      price: 199,
      originalPrice: 399,
      description: "Complete water quality analysis and TDS testing.",
      features: ["TDS Testing", "pH Level Check", "Detailed Report", "Recommendations"],
      duration: "15 Minutes",
      icon: "🧪"
    },
    {
      id: "emergency",
      title: "Emergency Service",
      price: 599,
      originalPrice: 999,
      description: "24/7 emergency RO repair and maintenance service.",
      features: ["24/7 Available", "Same Day Service", "Emergency Response", "Quick Fix"],
      duration: "Within 2 Hours",
      icon: "🚨"
    }
  ];

  return (
    <div>
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-6xl mx-auto px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Professional RO Services</h1>
          <p className="text-xl mb-8">Expert installation, repair, and maintenance services for all RO water purifiers</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <div className="text-2xl font-bold">500+</div>
              <div className="text-sm">Happy Customers</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm">Service Available</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <div className="text-2xl font-bold">5★</div>
              <div className="text-sm">Customer Rating</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <div className="text-2xl font-bold">2H</div>
              <div className="text-sm">Response Time</div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Service Packages</h2>
          <p className="text-gray-600 text-lg">Choose the perfect service package for your RO water purifier needs</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} {...service} />
          ))}
        </div>

        {/* Why Choose Us Section */}
        <section className="mt-16 bg-gray-50 rounded-xl p-8">
          <h3 className="text-2xl font-bold text-center mb-8">Why Choose Our Services?</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-4">🏆</div>
              <h4 className="font-semibold mb-2">Certified Technicians</h4>
              <p className="text-gray-600">Our technicians are certified and trained to handle all RO brands</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">⚡</div>
              <h4 className="font-semibold mb-2">Quick Service</h4>
              <p className="text-gray-600">Same-day service with 2-hour response time for emergencies</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🛡️</div>
              <h4 className="font-semibold mb-2">Service Warranty</h4>
              <p className="text-gray-600">All our services come with comprehensive warranty coverage</p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="mt-12 text-center">
          <div className="bg-blue-600 text-white rounded-xl p-8">
            <h3 className="text-2xl font-bold mb-4">Need Immediate Service?</h3>
            <p className="mb-6">Book our emergency service and get your RO fixed within 2 hours</p>
            <a
              href="/booking"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 inline-block"
            >
              Book Emergency Service
            </a>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
