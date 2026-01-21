"use client";
import { useState, useEffect } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    phone: "",
    subject: "",
    message: "" 
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [whatsappLink, setWhatsappLink] = useState("");

  // Get service from URL parameter
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const service = urlParams.get('service');
    if (service) {
      setForm(prev => ({ ...prev, subject: `Enquiry about ${service}` }));
    }
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      setLoading(false);

      if (data.success) {
        setStatus("✅ WhatsApp link generated successfully!");
        setWhatsappLink(data.whatsappLink);
        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setStatus(`❌ ${data.error || "Failed to generate WhatsApp link. Please try again."}`);
      }
    } catch (error) {
      setLoading(false);
      setStatus("❌ Error occurred. Please try again.");
    }
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl mb-8">Get in touch with our RO experts for any questions or support</p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
            <form
              onSubmit={handleSubmit}
              className="space-y-4 bg-gray-50 p-6 rounded-xl shadow-md"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name *"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email *"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="tel"
                  placeholder="Phone Number *"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
                <input
                  type="text"
                  placeholder="Subject *"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              
              <textarea
                placeholder="Your Message *"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows="5"
                required
              />
              
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-medium"
              >
                {loading ? "Generating..." : "Send Message via WhatsApp"}
              </button>
            </form>
            
            {status && <p className="mt-4 text-center">{status}</p>}
            
            {whatsappLink && (
              <div className="mt-6 bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="font-semibold text-green-800 mb-2">📱 Send Message via WhatsApp</h3>
                <p className="text-green-700 text-sm mb-3">
                  Click the button below to send your message via WhatsApp
                </p>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 inline-flex items-center space-x-2"
                >
                  <span>📱</span>
                  <span>Send via WhatsApp</span>
                </a>
              </div>
            )}
          </div>

          {/* Contact Information */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
            
            <div className="space-y-6">
              {/* Contact Cards */}
              <div className="bg-white border rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="text-2xl mr-3">📞</div>
                  <div>
                    <h3 className="font-semibold">Phone Support</h3>
                    <p className="text-gray-600">Call us for immediate assistance</p>
                  </div>
                </div>
                <div className="text-lg font-medium text-blue-600">+91 98765 43210</div>
                <div className="text-sm text-gray-500">Available 24/7</div>
              </div>

              <div className="bg-white border rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="text-2xl mr-3">📧</div>
                  <div>
                    <h3 className="font-semibold">Email Support</h3>
                    <p className="text-gray-600">Send us detailed queries</p>
                  </div>
                </div>
                <div className="text-lg font-medium text-blue-600">support@rowater.com</div>
                <div className="text-sm text-gray-500">Response within 2 hours</div>
              </div>

              <div className="bg-white border rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="text-2xl mr-3">📍</div>
                  <div>
                    <h3 className="font-semibold">Service Areas</h3>
                    <p className="text-gray-600">We serve across the city</p>
                  </div>
                </div>
                <div className="text-sm text-gray-600">
                  • All major areas covered<br/>
                  • Free home service<br/>
                  • Same-day service available
                </div>
              </div>

              <div className="bg-white border rounded-lg p-6 shadow-sm">
                <div className="flex items-center mb-4">
                  <div className="text-2xl mr-3">🕐</div>
                  <div>
                    <h3 className="font-semibold">Business Hours</h3>
                    <p className="text-gray-600">Our service timings</p>
                  </div>
                </div>
                <div className="text-sm text-gray-600">
                  <div className="mb-1">Monday - Saturday: 8:00 AM - 8:00 PM</div>
                  <div className="mb-1">Sunday: 9:00 AM - 6:00 PM</div>
                  <div className="text-green-600 font-medium">Emergency Service: 24/7</div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-8 bg-blue-50 rounded-lg p-6">
              <h3 className="font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <a
                  href="/booking"
                  className="block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-center"
                >
                  Book Service Now
                </a>
                <a
                  href="/products"
                  className="block bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 text-center"
                >
                  View Products
                </a>
                <a
                  href="/services"
                  className="block bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 text-center"
                >
                  Our Services
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
