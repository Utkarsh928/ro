"use client";
import { useState } from "react";

export default function ProductCard({ image, name, price, description, id }) {
  const [showPurchaseForm, setShowPurchaseForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [whatsappLink, setWhatsappLink] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    quantity: 1
  });

  async function handlePurchase(e) {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    const res = await fetch("/api/purchase-simple", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        productName: name,
        productPrice: price,
        productId: id
      }),
    });

    const data = await res.json();
    setLoading(false);

    if (data.success) {
      setStatus("✅ WhatsApp link generated successfully!");
      setWhatsappLink(data.whatsappLink);
      setForm({ name: "", phone: "", address: "", quantity: 1 });
      setShowPurchaseForm(false);
    } else {
      setStatus(`❌ ${data.error || "Failed to generate WhatsApp link. Please try again."}`);
    }
  }

  return (
    <div className="border rounded-lg shadow hover:shadow-lg p-4 text-center">
      <img src={image} alt={name} className="w-full h-40 object-contain mb-4" />
      <h3 className="text-xl font-semibold">{name}</h3>
      <p className="text-gray-600 text-sm mb-2">{description}</p>
      <p className="text-lg font-bold text-blue-600 mb-4">₹{price}</p>
      
      <div className="space-y-2">
        <button 
          onClick={() => setShowPurchaseForm(true)}
          className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Buy Now
        </button>
        <button 
          onClick={() => window.location.href = '/booking'}
          className="w-full bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Book Service
        </button>
      </div>

      {showPurchaseForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
            <h3 className="text-xl font-bold mb-4">Purchase {name}</h3>
            <form onSubmit={handlePurchase} className="space-y-4">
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
              <textarea
                placeholder="Delivery Address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full p-2 border rounded"
                rows="3"
                required
              />
              <div className="flex items-center space-x-2">
                <label>Quantity:</label>
                <input
                  type="number"
                  min="1"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: parseInt(e.target.value) })}
                  className="w-20 p-2 border rounded"
                />
              </div>
              <div className="flex space-x-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                >
                  {loading ? "Sending..." : `Purchase (₹${price * form.quantity})`}
                </button>
                <button
                  type="button"
                  onClick={() => setShowPurchaseForm(false)}
                  className="flex-1 bg-gray-500 text-white py-2 rounded hover:bg-gray-600"
                >
                  Cancel
                </button>
              </div>
            </form>
            {status && <p className="mt-4 text-center text-sm">{status}</p>}
            
            {whatsappLink && (
              <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="font-semibold text-green-800 mb-2">📱 Send Purchase Request</h4>
                <p className="text-green-700 text-sm mb-3">
                  Click the button below to send your purchase request via WhatsApp
                </p>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 inline-flex items-center space-x-2 text-sm"
                >
                  <span>📱</span>
                  <span>Send via WhatsApp</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
