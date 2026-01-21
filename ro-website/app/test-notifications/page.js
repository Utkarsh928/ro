"use client";
import { useState } from "react";

export default function TestNotifications() {
  const [testData, setTestData] = useState({
    name: "Test Customer",
    phone: "+919876543210",
    service: "Installation",
    address: "123 Test Street, Test City"
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  async function testWhatsAppLink() {
    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/booking-free", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(testData),
      });

      const data = await res.json();
      setLoading(false);

      if (data.success) {
        setResult(`✅ WhatsApp link generated: ${data.whatsappLink}`);
      } else {
        setResult("❌ Failed to generate link");
      }
    } catch (error) {
      setLoading(false);
      setResult("❌ Error occurred");
    }
  }

  async function testEmail() {
    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/booking-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(testData),
      });

      const data = await res.json();
      setLoading(false);

      if (data.success) {
        setResult("✅ Email sent successfully!");
      } else {
        setResult("❌ Failed to send email");
      }
    } catch (error) {
      setLoading(false);
      setResult("❌ Error occurred");
    }
  }

  async function testUniversal() {
    setLoading(true);
    setResult("");

    try {
      const res = await fetch("/api/notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "booking", ...testData }),
      });

      const data = await res.json();
      setLoading(false);

      if (data.success) {
        let resultText = "✅ Universal notification sent!\n";
        if (data.whatsappLink) resultText += `📱 WhatsApp Link: ${data.whatsappLink}\n`;
        if (data.emailSent) resultText += "📧 Email sent\n";
        if (data.errors.length > 0) resultText += `⚠️ Errors: ${data.errors.join(", ")}`;
        setResult(resultText);
      } else {
        setResult("❌ Failed to send notification");
      }
    } catch (error) {
      setLoading(false);
      setResult("❌ Error occurred");
    }
  }

  return (
    <div className="max-w-2xl mx-auto py-12">
      <h1 className="text-3xl font-bold mb-6 text-center">🧪 Test Notification Methods</h1>
      
      <div className="bg-gray-100 p-6 rounded-lg mb-6">
        <h3 className="font-semibold mb-4">Test Data:</h3>
        <div className="space-y-2">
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <button
          onClick={testWhatsAppLink}
          disabled={loading}
          className="bg-green-500 text-white p-4 rounded-lg hover:bg-green-600 disabled:opacity-50"
        >
          📱 Test WhatsApp Link
        </button>
        
        <button
          onClick={testEmail}
          disabled={loading}
          className="bg-blue-500 text-white p-4 rounded-lg hover:bg-blue-600 disabled:opacity-50"
        >
          📧 Test Email
        </button>
        
        <button
          onClick={testUniversal}
          disabled={loading}
          className="bg-purple-500 text-white p-4 rounded-lg hover:bg-purple-600 disabled:opacity-50"
        >
          🔄 Test Universal
        </button>
      </div>

      {loading && <p className="text-center">⏳ Testing...</p>}
      
      {result && (
        <div className="bg-white border rounded-lg p-4">
          <h3 className="font-semibold mb-2">Result:</h3>
          <pre className="whitespace-pre-wrap text-sm">{result}</pre>
        </div>
      )}

      <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <h3 className="font-semibold text-yellow-800 mb-2">📋 Setup Instructions:</h3>
        <ol className="text-yellow-700 text-sm space-y-1">
          <li>1. Create <code>.env.local</code> file</li>
          <li>2. Add <code>ADMIN_WHATSAPP=+919876543210</code> (your number)</li>
          <li>3. Optional: Add Gmail credentials for email testing</li>
          <li>4. Test each method above</li>
        </ol>
      </div>
    </div>
  );
}

