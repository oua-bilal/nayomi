# Quick Start Guide - Delicious Bites Restaurant Website

## 📋 System Requirements

- Node.js 14+ (for backend)
- npm or yarn (for package management)
- Any modern web browser
- (Optional) WhatsApp installed on device or WhatsApp Web

## 🚀 Quick Start (5 minutes)

### Option 1: Frontend Only (Fastest)

1. **Open the website:**
   - Simply double-click `public/index.html` or
   - Use any local server: `python -m http.server 8000`
   - Open browser to `http://localhost:8000/public`

2. **Test the features:**
   - Browse menu items
   - Add items to cart
   - Test checkout with your phone number

### Option 2: Frontend + Backend (Full Features)

#### Step 1: Backend Setup
```bash
# Navigate to backend folder
cd restaurant-website/backend

# Install dependencies
npm install

# Start server
npm start
```
You should see:
```
╔════════════════════════════════════════╗
║   Delicious Bites Restaurant API       ║
║   Server running on port 5000          ║
║   http://localhost:5000                ║
╚════════════════════════════════════════╝
```

#### Step 2: Frontend Setup
```bash
# In a new terminal, navigate to project root
cd restaurant-website

# Start a simple HTTP server
# Python 3
python -m http.server 8000

# Or Node (if you have http-server installed)
npx http-server public
```

#### Step 3: Access Website
- Open `http://localhost:8000/public/index.html` in browser
- Admin Dashboard: `http://localhost:8000/public/admin.html`

## 🎨 Customization (First Steps)

### 1. Replace Restaurant Logo
```
Place your logo file: restaurant-website/public/images/649228985_18043145285547307_1544024651337804590_n.jpg
```

### 2. Update Restaurant Name
**File:** `public/index.html`
- Change "Delicious Bites" to your restaurant name (multiple places)

### 3. Update Colors (Orange/White/Black Theme)
**File:** `public/css/style.css`
```css
:root {
    --primary-orange: #ff8c00;  /* Main color */
    --dark-orange: #e67e00;     /* Hover color */
    --black: #1a1a1a;           /* Dark color */
    --white: #ffffff;           /* Background */
}
```

### 4. Update Menu Items
**File:** `public/js/app.js` (Lines 1-50)
```javascript
const menuItems = [
    {
        id: 1,
        name: "Your Dish Name",
        category: "appetizers",  // or main, desserts, drinks
        price: 9.99,
        description: "Dish description",
        image: "https://image-url.jpg"
    }
    // Add more items...
];
```

### 5. Update Restaurant Info
**File:** `public/index.html` (Search for "Opening Hours")
- Update opening hours
- Update address and location
- Update phone number
- Update map coordinates

## 📱 WhatsApp Integration

### How It Works
1. Customer enters phone number (with country code)
2. Clicks "Confirm via WhatsApp"
3. WhatsApp opens with pre-filled order message
4. Restaurant receives order to confirm

### Phone Number Format
Must include country code:
- USA: +1 5551234567
- UK: +44 7911123456
- India: +91 9876543210

### (Optional) Automatic Messages
To send automatic WhatsApp messages without user interaction:

1. **Sign up for Twilio:**
   - Visit https://www.twilio.com
   - Create account and get API credentials

2. **Add to `.env`:**
```
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+1234567890
```

3. **Update backend `server.js`:**
```javascript
const twilio = require('twilio');
// Configure and use Twilio client for sending messages
```

## 🛒 Cart Features

✅ **Add items** - Browse menu and add to cart
✅ **Cart persistence** - Cart saved in browser (survives page refresh)
✅ **Modify quantities** - Increase/decrease item counts
✅ **View summary** - See subtotal, tax, and total
✅ **Remove items** - Remove single items or clear entire cart
✅ **Checkout** - Enter delivery details and confirm order

## 📊 Admin Dashboard

Access at: `http://localhost:8000/public/admin.html`

Features:
- View all orders
- See order statistics
- Update order status
- Track revenue
- Recent orders display

**Note:** Requires backend server to be running

## 🔧 Troubleshooting

### Website Won't Load
**Solution:**
- Make sure you're accessing correct URL
- Check if port 8000 is available
- Try: `npx http-server public -p 8001`

### Backend Won't Start
**Solution:**
```bash
# Check if Node installed
node --version

# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules
npm install

# Try starting again
npm start
```

### WhatsApp Not Opening
**Solution:**
- Check phone number format (needs +country code)
- Make sure WhatsApp is installed
- On desktop, WhatsApp Web must be synced

### Cart Not Saving
**Solution:**
- Check browser allows local storage
- Clear browser cache
- Try incognito/private mode
- Check browser console for errors

## 📁 File Structure Reference

```
restaurant-website/
├── public/
│   ├── index.html              ← Main website
│   ├── admin.html              ← Admin dashboard
│   ├── css/
│   │   └── style.css           ← All styling
│   ├── js/
│   │   └── app.js              ← Frontend logic
│   └── images/                 ← Logo and images
│
├── backend/
│   ├── server.js               ← Express server
│   ├── package.json            ← Dependencies
│   ├── .env                    ← Environment variables
│   └── node_modules/           ← Installed packages
│
├── README.md                   ← Full documentation
└── SETUP.md                    ← This file
```

## 🌐 Deployment

### Deploy Frontend (Free)

**Vercel:**
1. Upload `public/` folder to Vercel
2. Get live URL instantly

**Netlify:**
1. Drag & drop `public/` folder
2. Deploy automatically

**GitHub Pages:**
1. Push to GitHub
2. Enable Pages in settings
3. Automatic deployment

### Deploy Backend (Free/Paid)

**Railway.app (Recommended):**
1. Connect GitHub repo
2. Select backend folder
3. Deploy with one click

**Heroku:**
1. Connect GitHub
2. Add Procfile: `web: node backend/server.js`
3. Deploy branch

**Render.com:**
1. Create new service
2. Connect repository
3. Set build command: `npm install`
4. Set start command: `node server.js`

## ✨ Advanced Customization

### Change Font
In `public/css/style.css`, update:
```css
body {
    font-family: 'Your Font', serif;
}
```

### Add Payment Gateway
Update `sendToWhatsApp()` function to redirect to Stripe/PayPal

### Add Email Notifications
Integrate SendGrid or Mailgun in backend

### Add Real-time Updates
Use Socket.io for live order status updates

## 📞 Support Resources

- **Frontend Issues:** Check browser console (F12)
- **Backend Issues:** Check terminal output
- **API Issues:** Test with Postman
- **WhatsApp Issues:** Check phone number format

## 🎯 Next Steps

1. ✅ Test website locally
2. ✅ Customize menu and info
3. ✅ Test ordering and WhatsApp
4. ✅ Deploy to production
5. ✅ Promote restaurant

---

**Ready to serve delicious orders!** 🍽️
