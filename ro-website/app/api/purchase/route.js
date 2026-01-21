import twilio from "twilio";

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

    // Check if Twilio credentials are configured
    if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN) {
      console.error("Twilio credentials not configured");
      return new Response(JSON.stringify({ 
        success: false, 
        error: "Twilio credentials not configured. Please check your .env.local file." 
      }), { status: 500 });
    }

    // Initialize Twilio client
    const client = twilio(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_AUTH_TOKEN
    );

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

    // Send WhatsApp message
    const messageResult = await client.messages.create({
      from: "whatsapp:" + process.env.TWILIO_WHATSAPP_FROM,
      to: "whatsapp:" + process.env.ADMIN_WHATSAPP,
      body: message,
    });

    console.log("WhatsApp purchase notification sent successfully:", messageResult.sid);

    return new Response(JSON.stringify({ 
      success: true, 
      messageId: messageResult.sid,
      message: "Purchase notification sent to WhatsApp successfully!"
    }), { status: 200 });

  } catch (error) {
    console.error("Purchase Error:", error);
    
    // Return more specific error information
    let errorMessage = "Failed to send WhatsApp notification";
    if (error.code === 20003) {
      errorMessage = "Authentication failed. Please check your Twilio credentials.";
    } else if (error.code === 21211) {
      errorMessage = "Invalid WhatsApp number format. Please check ADMIN_WHATSAPP.";
    } else if (error.code === 63016) {
      errorMessage = "WhatsApp sandbox not configured. Please complete Twilio WhatsApp setup.";
    }
    
    return new Response(JSON.stringify({ 
      success: false, 
      error: errorMessage,
      details: error.message 
    }), { status: 500 });
  }
}
