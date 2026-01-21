# RO Water Purifier Website

A complete RO (Reverse Osmosis) water purifier website where customers can book services and purchase RO systems. You'll receive WhatsApp notifications for all bookings and purchases.

## Features

- 🛍️ **Product Catalog**: Browse and purchase RO purifiers
- 📅 **Service Booking**: Book installation, repair, maintenance services
- 📱 **WhatsApp Notifications**: Get instant notifications for bookings and purchases
- 📱 **Responsive Design**: Works on all devices
- ⚡ **Fast & Modern**: Built with Next.js 15 and Tailwind CSS

## 🆓 Quick Setup (FREE Version)

### 1. Install Dependencies
```bash
cd ro-website
npm install
```

### 2. Environment Configuration (FREE)

Create `.env.local` file in the `ro-website` folder:

```env
# Your WhatsApp number (replace with your actual number)
ADMIN_WHATSAPP=+919876543210

# Optional: Email notifications (free with Gmail)
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
ADMIN_EMAIL=admin@yourcompany.com
```

**That's it! No API keys needed for the free version.**

### 3. Run the Website
```bash
npm run dev
```

Visit `http://localhost:3000`

## 💰 Premium Setup (Twilio - Optional)

If you want automatic WhatsApp notifications (no manual clicking):

### 1. Create Twilio Account
- Go to [console.twilio.com](https://console.twilio.com/)
- Get WhatsApp Sandbox credentials
- Add to `.env.local`:

```env
# Premium Twilio Configuration (Optional)
TWILIO_ACCOUNT_SID=your_twilio_account_sid_here
TWILIO_AUTH_TOKEN=your_twilio_auth_token_here
TWILIO_WHATSAPP_FROM=+14155238886
```

## How It Works

### 🆓 Free Version:
1. **Customer fills form** → Clicks "Generate WhatsApp Link"
2. **Website creates link** → Opens WhatsApp with pre-filled message
3. **Customer clicks send** → You receive notification instantly

### 💰 Premium Version (Twilio):
1. **Customer fills form** → Submits
2. **Automatic WhatsApp** → Sent directly to your phone
3. **No manual clicking** → Fully automated

### For Customers:
1. **Browse Products**: Visit `/products` to see RO purifiers
2. **Purchase**: Click "Buy Now" → Fill form → Get WhatsApp link/confirmation
3. **Book Service**: Visit `/booking` → Select service type → Get WhatsApp link/confirmation

### For You (Admin):
- 📱 **WhatsApp Notifications**: You'll receive detailed messages for:
  - New product purchases with customer details
  - Service bookings with preferred dates/times
  - Priority levels (Normal/Urgent/Emergency)

## WhatsApp Message Examples

### Purchase Notification:
```
🛒 New Purchase Request!

👤 Customer: John Doe
📞 Phone: +919876543210
📍 Address: 123 Main St, City

🛍️ Product: Kent Grand Plus
💰 Price: ₹12499
📦 Quantity: 1
💵 Total: ₹12499

🆔 Product ID: kent-grand-plus
```

### Service Booking:
```
📢 New RO Service Booking!

👤 Customer: Jane Smith
📞 Phone: +919876543210
🔧 Service: Installation
📍 Address: 456 Oak Ave, City

📅 Preferred Date: 2024-01-15
🕐 Preferred Time: Morning (9AM-12PM)
⚡ Priority: URGENT
```

## Customization

### Add More Products
Edit `app/products/page.js`:
```javascript
const products = [
  {
    id: "your-product-id",
    name: "Your RO Model",
    price: 9999,
    description: "Product description",
    image: "/images/your-image.png",
    features: ["Feature 1", "Feature 2"]
  }
];
```

### Modify Services
Edit `app/booking/page.js` service options:
```javascript
<option value="Your Service">Your Service Name</option>
```

### Change WhatsApp Messages
Edit the message templates in:
- `app/api/booking/route.js` (for service bookings)
- `app/api/purchase/route.js` (for product purchases)

## Production Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms
- Netlify
- Railway
- DigitalOcean App Platform

## Troubleshooting

### WhatsApp Not Working?
1. Check Twilio credentials in `.env.local`
2. Verify WhatsApp sandbox is active
3. Ensure your phone number is verified in Twilio
4. Check Twilio console for error logs

### Images Not Loading?
- Add product images to `public/images/` folder
- Update image paths in product data

### Form Not Submitting?
- Check browser console for errors
- Verify API routes are working
- Check network tab for failed requests

## Support

For issues or questions:
1. Check Twilio documentation
2. Verify environment variables
3. Check browser console for errors

## License

MIT License - Feel free to use for your business!