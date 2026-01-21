// Free WhatsApp notification service using WhatsApp Web links
// This is completely free and doesn't require any API keys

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
${urgencyEmoji} Priority: ${urgency.toUpperCase()}`;

    // Encode message for WhatsApp URL
    const encodedMessage = encodeURIComponent(message);
    
    // Your WhatsApp number (replace with your actual number)
    const adminWhatsApp = process.env.ADMIN_WHATSAPP || '+919876543210';
    
    // Create WhatsApp Web link
    const whatsappLink = `https://wa.me/${adminWhatsApp.replace(/[^0-9]/g, '')}?text=${encodedMessage}`;

    // Return the WhatsApp link instead of sending directly
    return new Response(JSON.stringify({ 
      success: true, 
      whatsappLink: whatsappLink,
      message: "WhatsApp link generated successfully"
    }), { status: 200 });

  } catch (error) {
    console.error("Booking Error:", error);
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
  }
}

