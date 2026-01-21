// Universal notification service - tries multiple free methods
export async function POST(req) {
  try {
    const body = await req.json();
    const { type, ...data } = body; // type: 'booking' or 'purchase'

    const results = {
      whatsappLink: null,
      emailSent: false,
      errors: []
    };

    // Method 1: Generate WhatsApp Web Link (Always works)
    try {
      let message = '';
      
      if (type === 'booking') {
        const { name, phone, service, address, preferredDate, preferredTime, urgency } = data;
        const urgencyEmoji = urgency === 'emergency' ? '🚨' : urgency === 'urgent' ? '⚡' : '📅';
        
        message = `📢 New RO Service Booking!

👤 Customer: ${name}
📞 Phone: ${phone}
🔧 Service: ${service}
📍 Address: ${address}

📅 Preferred Date: ${preferredDate || 'Not specified'}
🕐 Preferred Time: ${preferredTime || 'Not specified'}
${urgencyEmoji} Priority: ${urgency.toUpperCase()}`;
      } else if (type === 'purchase') {
        const { name, phone, address, quantity, productName, productPrice, productId } = data;
        const totalPrice = productPrice * quantity;
        
        message = `🛒 New Purchase Request!

👤 Customer: ${name}
📞 Phone: ${phone}
📍 Address: ${address}

🛍️ Product: ${productName}
💰 Price: ₹${productPrice}
📦 Quantity: ${quantity}
💵 Total: ₹${totalPrice}

🆔 Product ID: ${productId}`;
      }

      const adminWhatsApp = process.env.ADMIN_WHATSAPP || '+919876543210';
      const encodedMessage = encodeURIComponent(message);
      results.whatsappLink = `https://wa.me/${adminWhatsApp.replace(/[^0-9]/g, '')}?text=${encodedMessage}`;
      
    } catch (error) {
      results.errors.push(`WhatsApp link error: ${error.message}`);
    }

    // Method 2: Try Email (if configured)
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      try {
        const nodemailer = await import('nodemailer');
        
        const transporter = nodemailer.createTransporter({
          service: 'gmail',
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
          }
        });

        const subject = type === 'booking' ? 
          `🚨 New RO Service Booking - ${data.urgency?.toUpperCase()}` : 
          `🛒 New RO Purchase Request`;

        const html = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #2563eb;">${type === 'booking' ? '📢 New RO Service Booking!' : '🛒 New Purchase Request!'}</h2>
            <div style="background: #f8fafc; padding: 20px; border-radius: 8px;">
              ${Object.entries(data).map(([key, value]) => 
                `<p><strong>${key}:</strong> ${value}</p>`
              ).join('')}
            </div>
            ${results.whatsappLink ? `
              <div style="text-align: center; margin: 20px 0;">
                <a href="${results.whatsappLink}" 
                   style="background: #25d366; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px;">
                  📱 Reply on WhatsApp
                </a>
              </div>
            ` : ''}
          </div>
        `;

        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER,
          subject,
          html
        });

        results.emailSent = true;
      } catch (error) {
        results.errors.push(`Email error: ${error.message}`);
      }
    }

    return new Response(JSON.stringify({ 
      success: true, 
      ...results,
      message: "Notifications processed"
    }), { status: 200 });

  } catch (error) {
    console.error("Universal Notification Error:", error);
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
  }
}

