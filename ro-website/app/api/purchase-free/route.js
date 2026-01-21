// Free WhatsApp notification service for purchases using WhatsApp Web links
// This is completely free and doesn't require any API keys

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
    const message = `🛒 New Purchase Request!

👤 Customer: ${name}
📞 Phone: ${phone}
📍 Address: ${address}

🛍️ Product: ${productName}
💰 Price: ₹${productPrice}
📦 Quantity: ${quantity}
💵 Total: ₹${totalPrice}

🆔 Product ID: ${productId}`;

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
    console.error("Purchase Error:", error);
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
  }
}

