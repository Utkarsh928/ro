// Simple WhatsApp Web Link Service - No API keys required!
// This creates WhatsApp links that open directly to your WhatsApp

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, phone, service, address, preferredDate, preferredTime, urgency } = body;

    // Format urgency emoji
    const urgencyEmoji = urgency === 'emergency' ? '🚨' : urgency === 'urgent' ? '⚡' : '📅';
    
    // Create WhatsApp message
    const message = `📢 New RO Service Booking!

👤 Customer: ${name}
📞 Phone: ${phone}
🔧 Service: ${service}
📍 Address: ${address}

📅 Preferred Date: ${preferredDate || 'Not specified'}
🕐 Preferred Time: ${preferredTime || 'Not specified'}
${urgencyEmoji} Priority: ${urgency.toUpperCase()}

🕐 Booking Time: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`;

    // Your WhatsApp number (replace with your actual number)
    const adminWhatsApp = process.env.ADMIN_WHATSAPP || '+919876543210';
    
    // Create WhatsApp Web link
    const whatsappLink = `https://wa.me/${adminWhatsApp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;

    return new Response(JSON.stringify({ 
      success: true, 
      whatsappLink: whatsappLink,
      message: "WhatsApp link generated successfully! Click the link to send the booking."
    }), { status: 200 });

  } catch (error) {
    console.error("WhatsApp Link Error:", error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: "Failed to generate WhatsApp link" 
    }), { status: 500 });
  }
}

