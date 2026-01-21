"use client";
import { useState, useEffect } from "react";

export default function BookingPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    address: "",
    preferredDate: "",
    preferredTime: "",
    urgency: "normal"
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [whatsappLink, setWhatsappLink] = useState("");

  // Get service from URL parameter
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const service = urlParams.get('service');
    if (service) {
      setForm(prev => ({ ...prev, service: service }));
    }
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    const res = await fetch("/api/booking-simple", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    setLoading(false);

    if (data.success) {
      setStatus("✅ WhatsApp link generated successfully!");
      setWhatsappLink(data.whatsappLink);
      setForm({ name: "", phone: "", service: "", address: "", preferredDate: "", preferredTime: "", urgency: "normal" });
    } else {
      setStatus(`❌ ${data.error || "Failed to generate WhatsApp link. Please try again."}`);
    }
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Book RO Service</h1>
          <p className="text-xl mb-8">Professional RO installation, repair, and maintenance services</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <div className="text-2xl font-bold">2H</div>
              <div className="text-sm">Response Time</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm">Emergency Service</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <div className="text-2xl font-bold">500+</div>
              <div className="text-sm">Happy Customers</div>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <div className="text-2xl font-bold">5★</div>
              <div className="text-sm">Customer Rating</div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-8 py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-4">Service Booking Form</h2>
          <p className="text-gray-600">Fill the form below and we'll contact you within 2 hours</p>
        </div>
        <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-gray-100 p-6 rounded-xl shadow-md"
      >
        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Your Name *"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            required
          />
          <input
            type="tel"
            placeholder="Phone Number *"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            required
          />
        </div>
        <select
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          required
        >
          <option value="">Select Service Type</option>
          <option value="RO Installation">New RO Installation</option>
          <option value="RO Repair Service">RO Repair Service</option>
          <option value="Regular Maintenance">Regular Maintenance</option>
          <option value="Filter Replacement">Filter Replacement</option>
          <option value="AMC (Annual Maintenance)">AMC (Annual Maintenance)</option>
          <option value="Water Quality Testing">Water Quality Testing</option>
          <option value="Emergency Service">Emergency Service</option>
        </select>
        <textarea
          placeholder="Your Address *"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          rows="3"
          required
        />
        <div className="grid grid-cols-2 gap-4">
          <input
            type="date"
            placeholder="Preferred Date"
            value={form.preferredDate}
            onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            min={new Date().toISOString().split('T')[0]}
          />
          <select
            value={form.preferredTime}
            onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="">Preferred Time</option>
            <option value="Morning (9AM-12PM)">Morning (9AM-12PM)</option>
            <option value="Afternoon (12PM-3PM)">Afternoon (12PM-3PM)</option>
            <option value="Evening (3PM-6PM)">Evening (3PM-6PM)</option>
            <option value="Any Time">Any Time</option>
          </select>
        </div>
        <select
          value={form.urgency}
          onChange={(e) => setForm({ ...form, urgency: e.target.value })}
          className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
        >
          <option value="normal">Normal Priority</option>
          <option value="urgent">Urgent (Same Day)</option>
          <option value="emergency">Emergency</option>
        </select>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-medium"
        >
          {loading ? "Generating WhatsApp Link..." : "Generate WhatsApp Link"}
        </button>
      </form>
      
      {status && <p className="mt-4 text-center">{status}</p>}
      
      {whatsappLink && (
        <div className="mt-6 text-center">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
            <h3 className="font-semibold text-green-800 mb-2">📱 Send Booking via WhatsApp</h3>
            <p className="text-green-700 text-sm mb-4">
              Click the button below to open WhatsApp with your booking details pre-filled
            </p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 inline-flex items-center space-x-2"
            >
              <span>📱</span>
              <span>Send Booking via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
