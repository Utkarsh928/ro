"use client";

export default function TestWhatsApp() {
  async function sendTest() {
    const res = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "Test User",
        email: "test@ro.com",
        message: "This is a test WhatsApp notification.",
      }),
    });

    const data = await res.json();
    alert(data.success ? "✅ WhatsApp sent!" : "❌ Failed to send.");
  }

  return (
    <button
      onClick={sendTest}
      className="px-4 py-2 bg-green-600 text-white rounded-lg"
    >
      Send Test WhatsApp
    </button>
  );
}
