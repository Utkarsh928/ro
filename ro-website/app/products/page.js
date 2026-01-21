import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ProductCard from "../../components/ProductCard";

export default function ProductsPage() {
  const products = [
    {
      id: "aquafresh-ro",
      name: "AquaFresh RO",
      price: 7999,
      description: "Best for homes with 5–6 members. 7-stage purification with mineral retention.",
      image: "/images/ro1.png",
      features: ["7-Stage Purification", "Mineral Retention", "1 Year Warranty", "Free Installation"]
    },
    {
      id: "kent-grand-plus",
      name: "Kent Grand Plus",
      price: 12499,
      description: "Advanced purification with UV + RO. Perfect for large families.",
      image: "/images/ro2.png",
      features: ["UV + RO Technology", "TDS Controller", "2 Year Warranty", "Free Service"]
    },
    {
      id: "livpure-ro",
      name: "Livpure RO",
      price: 9999,
      description: "Compact design, perfect for small families. Energy efficient.",
      image: "/images/ro3.png",
      features: ["Compact Design", "Energy Efficient", "1 Year Warranty", "Easy Maintenance"]
    },
    {
      id: "aquaguard-geneva",
      name: "Aquaguard Geneva",
      price: 14999,
      description: "Premium RO with smart features and WiFi connectivity.",
      image: "/images/ro4.png",
      features: ["Smart Features", "WiFi Connectivity", "3 Year Warranty", "Premium Service"]
    },
    {
      id: "pureit-revito",
      name: "Pureit Revito",
      price: 8999,
      description: "Reliable RO system with excellent water recovery rate.",
      image: "/images/ro5.png",
      features: ["High Recovery Rate", "Reliable Performance", "1 Year Warranty", "Quick Service"]
    },
    {
      id: "eureka-forbes",
      name: "Eureka Forbes Aquasure",
      price: 10999,
      description: "Advanced RO with copper infusion technology.",
      image: "/images/ro6.png",
      features: ["Copper Infusion", "Advanced Filtration", "2 Year Warranty", "Expert Installation"]
    }
  ];

  return (
    <div>
      <Navbar />
      <main className="p-8">
        <h1 className="text-3xl font-bold mb-6 text-center">Our Products</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p, index) => (
            <ProductCard key={p.id} {...p} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
