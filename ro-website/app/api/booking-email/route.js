import nodemailer from "nodemailer";

// Email notification service (free alternative)
export async function POST(req) {
  try {
    const body = await req.json();
    const { name, phone, service, address, preferredDate, preferredTime, urgency } = body;

    // Format urgency emoji
    const urgencyEmoji = urgency === 'emergency' ? '🚨' : urgency === 'urgent' ? '⚡' : '📅';
    
    // Create email transporter (using Gmail SMTP)
    const transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    // Email content
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER,
      subject: `🚨 New RO Service Booking - ${urgency.toUpperCase()}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">📢 New RO Service Booking!</h2>
          
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #1e40af; margin-top: 0;">Customer Details</h3>
            <p><strong>👤 Name:</strong> ${name}</p>
            <p><strong>📞 Phone:</strong> ${phone}</p>
            <p><strong>🔧 Service:</strong> ${service}</p>
            <p><strong>📍 Address:</strong> ${address}</p>
          </div>
          
          <div style="background: #f0f9ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #1e40af; margin-top: 0;">Booking Details</h3>
            <p><strong>📅 Preferred Date:</strong> ${preferredDate || 'Not specified'}</p>
            <p><strong>🕐 Preferred Time:</strong> ${preferredTime || 'Not specified'}</p>
            <p><strong>${urgencyEmoji} Priority:</strong> ${urgency.toUpperCase()}</p>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="https://wa.me/${process.env.ADMIN_WHATSAPP?.replace(/[^0-9]/g, '') || '919876543210'}?text=Hi, I received your RO service booking request. Let me get back to you shortly." 
               style="background: #25d366; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">
              📱 Reply on WhatsApp
            </a>
          </div>
          
          <p style="color: #6b7280; font-size: 14px; text-align: center;">
            This email was sent from your RO website booking system.
          </p>
        </div>
      `
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return new Response(JSON.stringify({ success: true }), { status: 200 });

  } catch (error) {
    console.error("Email Error:", error);
    return new Response(JSON.stringify({ success: false, error: error.message }), { status: 500 });
  }
}

