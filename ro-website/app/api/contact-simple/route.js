// Simple WhatsApp Web Link Service for Contact - No API keys required!

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, phone, subject, message } = body;

    // Create WhatsApp message for contact
    const whatsappMessage = `📩 New Contact Enquiry!

👤 Name: ${name}
📧 Email: ${email}
📞 Phone: ${phone}
📋 Subject: ${subject}

💬 Message:
${message}

🕐 Enquiry Time: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}

📋 Next Steps:
1. Review the enquiry details
2. Contact customer for clarification if needed
3. Provide appropriate response/solution`;

    // Your WhatsApp number (replace with your actual number)
    const adminWhatsApp = process.env.ADMIN_WHATSAPP || '+919876543210';
    
    // Create WhatsApp Web link
    const whatsappLink = `https://wa.me/${adminWhatsApp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(whatsappMessage)}`;

    return new Response(JSON.stringify({ 
      success: true, 
      whatsappLink: whatsappLink,
      message: "WhatsApp link generated successfully! Click the link to send the enquiry."
    }), { status: 200 });

  } catch (error) {
    console.error("Contact WhatsApp Link Error:", error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: "Failed to generate WhatsApp link" 
    }), { status: 500 });
  }
}


