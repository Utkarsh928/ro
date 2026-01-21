"use client";
import { useState } from "react";

export default function TestPage() {
  const [testData, setTestData] = useState({
    name: "Test Customer",
    phone: "+919876543210",
    service: "Installation",
    address: "123 Test Street, Test City"
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  async function testBooking() {
    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/booking-simple", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(testData),
      });

      const data = await res.json();
      setLoading(false);

      if (data.success) {
        setResult(`✅ Booking WhatsApp link generated!\n\nLink: ${data.whatsappLink}\n\nClick the link to test!`);
      } else {
        setResult(`❌ Failed: ${data.error}`);
      }
    } catch (error) {
      setLoading(false);
      setResult("❌ Error occurred");
    }
  }

  async function testPurchase() {
    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/purchase-simple", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...testData,
          productName: "Kent Grand Plus",
          productPrice: 12499,
          productId: "kent-grand-plus",
          quantity: 1
        }),
      });

      const data = await res.json();
      setLoading(false);

      if (data.success) {
        setResult(`✅ Purchase WhatsApp link generated!\n\nLink: ${data.whatsappLink}\n\nClick the link to test!`);
      } else {
        setResult(`❌ Failed: ${data.error}`);
      }
    } catch (error) {
      setLoading(false);
      setResult("❌ Error occurred");
    }
  }

  return (
    <div className="max-w-2xl mx-auto py-12">
      <h1 className="text-3xl font-bold mb-6 text-center">🧪 Test WhatsApp Notifications</h1>
      
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
        <h3 className="font-semibold text-blue-800 mb-4">📋 Setup Instructions:</h3>
        <ol className="text-blue-700 text-sm space-y-2">
          <li>1. Create <code>.env.local</code> file in ro-website folder</li>
          <li>2. Add <code>ADMIN_WHATSAPP=+919876543210</code> (your number)</li>
          <li>3. Restart development server</li>
          <li>4. Test the buttons below</li>
        </ol>
      </div>

      <div className="bg-gray-100 p-6 rounded-lg mb-6">
        <h3 className="font-semibold mb-4">Test Data:</h3>
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Customer Name"
            value={testData.name}
            onChange={(e) => setTestData({ ...testData, name: e.target.value })}
            className="w-full p-2 border rounded"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            value={testData.phone}
            onChange={(e) => setTestData({ ...testData, phone: e.target.value })}
            className="w-full p-2 border rounded"
          />
          <input
            type="text"
            placeholder="Service Type"
            value={testData.service}
            onChange={(e) => setTestData({ ...testData, service: e.target.value })}
            className="w-full p-2 border rounded"
          />
          <textarea
            placeholder="Address"
            value={testData.address}
            onChange={(e) => setTestData({ ...testData, address: e.target.value })}
            className="w-full p-2 border rounded"
            rows="2"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <button
          onClick={testBooking}
          disabled={loading}
          className="bg-green-500 text-white p-4 rounded-lg hover:bg-green-600 disabled:opacity-50"
        >
          📱 Test Booking WhatsApp Link
        </button>
        
        <button
          onClick={testPurchase}
          disabled={loading}
          className="bg-blue-500 text-white p-4 rounded-lg hover:bg-blue-600 disabled:opacity-50"
        >
          🛒 Test Purchase WhatsApp Link
        </button>
      </div>

      {loading && <p className="text-center">⏳ Testing...</p>}
      
      {result && (
        <div className="bg-white border rounded-lg p-4">
          <h3 className="font-semibold mb-2">Result:</h3>
          <pre className="whitespace-pre-wrap text-sm">{result}</pre>
        </div>
      )}

      <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-4">
        <h3 className="font-semibold text-green-800 mb-2">🎉 Ready to Use!</h3>
        <p className="text-green-700 text-sm">
          Once you've tested successfully, your customers can:
        </p>
        <ul className="text-green-700 text-sm mt-2 space-y-1">
          <li>• Book services at <code>/booking</code></li>
          <li>• Purchase products at <code>/products</code></li>
          <li>• You'll receive WhatsApp notifications instantly!</li>
        </ul>
      </div>
    </div>
  );
}


