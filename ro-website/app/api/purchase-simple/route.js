// Simple WhatsApp Web Link Service for Purchases - No API keys required!

export async function POST(req) {
  try {
    const body = await req.json();
    const { 
      name, 
      phone, 
      address, 
      quantity, 
      productName, 
      productPrice, 
      productId 
    } = body;

    const totalPrice = productPrice * quantity;

    // Create WhatsApp message for purchase
    const message = `🛒 New RO Purchase Request!

👤 Customer: ${name}
📞 Phone: ${phone}
📍 Address: ${address}

🛍️ Product: ${productName}
💰 Price: ₹${productPrice}
📦 Quantity: ${quantity}
💵 Total: ₹${totalPrice}

🆔 Product ID: ${productId}

🕐 Purchase Time: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}

📋 Next Steps:
1. Contact customer to confirm order
2. Arrange delivery/installation
3. Process payment`;

    // Your WhatsApp number (replace with your actual number)
    const adminWhatsApp = process.env.ADMIN_WHATSAPP || '+919876543210';
    
    // Create WhatsApp Web link
    const whatsappLink = `https://wa.me/${adminWhatsApp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;

    return new Response(JSON.stringify({ 
      success: true, 
      whatsappLink: whatsappLink,
      message: "WhatsApp link generated successfully! Click the link to send the purchase request."
    }), { status: 200 });

  } catch (error) {
    console.error("WhatsApp Link Error:", error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: "Failed to generate WhatsApp link" 
    }), { status: 500 });
  }
}


