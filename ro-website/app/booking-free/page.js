"use client";
import { useState } from "react";

export default function BookingPageFree() {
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

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const res = await fetch("/api/booking-free", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      setLoading(false);

      if (data.success) {
        setStatus("✅ WhatsApp link generated!");
        setWhatsappLink(data.whatsappLink);
        setForm({ name: "", phone: "", service: "", address: "", preferredDate: "", preferredTime: "", urgency: "normal" });
      } else {
        setStatus("❌ Failed to generate link. Try again.");
      }
    } catch (error) {
      setLoading(false);
      setStatus("❌ Error occurred. Please try again.");
    }
  }

  return (
    <div className="max-w-xl mx-auto py-12">
      <h1 className="text-3xl font-bold mb-6 text-center">Book RO Service (Free Version)</h1>
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <h3 className="font-semibold text-blue-800 mb-2">📱 How it works:</h3>
        <p className="text-blue-700 text-sm">
          Fill the form below and we'll generate a WhatsApp link. Click the link to send your booking directly to our WhatsApp!
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 bg-gray-100 p-6 rounded-xl shadow-md"
      >
        <input
          type="text"
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="tel"
          placeholder="Phone Number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full p-2 border rounded"
          required
        />
        <select
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className="w-full p-2 border rounded"
          required
        >
          <option value="">Select Service Type</option>
          <option value="Installation">New RO Installation</option>
          <option value="Repair">RO Repair Service</option>
          <option value="Maintenance">Regular Maintenance</option>
          <option value="Filter Change">Filter Replacement</option>
          <option value="AMC">Annual Maintenance Contract</option>
          <option value="Water Testing">Water Quality Testing</option>
        </select>
        <textarea
          placeholder="Your Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="w-full p-2 border rounded"
          rows="3"
          required
        />
        <div className="grid grid-cols-2 gap-4">
          <input
            type="date"
            placeholder="Preferred Date"
            value={form.preferredDate}
            onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
            className="w-full p-2 border rounded"
            min={new Date().toISOString().split('T')[0]}
          />
          <select
            value={form.preferredTime}
            onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
            className="w-full p-2 border rounded"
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
          className="w-full p-2 border rounded"
        >
          <option value="normal">Normal Priority</option>
          <option value="urgent">Urgent (Same Day)</option>
          <option value="emergency">Emergency</option>
        </select>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          {loading ? "Generating..." : "Generate WhatsApp Link"}
        </button>
      </form>
      
      {status && <p className="mt-4 text-center">{status}</p>}
      
      {whatsappLink && (
        <div className="mt-6 text-center">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 inline-flex items-center space-x-2"
          >
            <span>📱</span>
            <span>Send Booking via WhatsApp</span>
          </a>
          <p className="text-sm text-gray-600 mt-2">
            Click the button above to open WhatsApp with your booking details pre-filled
          </p>
        </div>
      )}
    </div>
  );
}

