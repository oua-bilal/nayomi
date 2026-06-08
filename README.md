# Delicious Bites - Restaurant Website

A modern, fully-functional restaurant website with food ordering and WhatsApp integration.

## Features

✨ **Frontend**
- Responsive design with orange, white, and black theme
- Hero section with restaurant branding
- Dynamic menu with category filtering
- Food items grid with images, descriptions, and prices
- Chef's specials section with limited-time offers
- Customer reviews section with star ratings
- Restaurant information (hours, location, contact)
- Contact form
- Google Maps integration
- Shopping cart with local storage persistence
- Checkout modal with customer information
- WhatsApp order confirmation

🔧 **Backend**
- Express.js API server
- Order management system
- Menu management endpoints
- Contact form handling
- WhatsApp integration ready
- CORS enabled for frontend-backend communication

## Project Structure

```
restaurant-website/
├── public/
│   ├── index.html          # Main website
│   ├── css/
│   │   └── style.css       # All styling (orange/white/black theme)
│   ├── js/
│   │   └── app.js          # Frontend logic and cart management
│   └── images/             # Restaurant images and logo
├── backend/
│   ├── server.js           # Express server
│   ├── package.json        # Backend dependencies
│   ├── .env                # Environment variables
│   └── README.md           # Backend documentation
├── README.md               # This file
└── .gitignore
```

## Installation & Setup

### 1. Frontend Setup (No Installation Needed)
The frontend is pure HTML/CSS/JavaScript - just open `public/index.html` in a browser!

### 2. Backend Setup

```bash
# Navigate to backend directory
cd restaurant-website/backend

# Install dependencies
npm install

# Start the server
npm start

# Or for development with auto-reload
npm run dev
```

The backend will run on `http://localhost:5000`

## Usage

### Running the Website

**Option 1: Frontend Only (without backend)**
- Simply open `public/index.html` in any browser
- Orders will be saved locally in browser storage
- WhatsApp integration works directly from the browser

**Option 2: Frontend + Backend**
1. Start backend: `npm start` in the backend folder
2. Open `public/index.html` in browser
3. Backend API available at `http://localhost:5000`

### How to Order

1. **Browse Menu**: Click category tabs to filter items
2. **Add Items**: Click "Add to Cart" button on menu items
3. **View Cart**: Click shopping cart icon in header
4. **Checkout**: Click "Proceed to Checkout"
5. **Confirm Order**: Enter your details and click "Confirm via WhatsApp"
6. **WhatsApp**: Your order will open in WhatsApp to confirm with the restaurant

## API Endpoints

### Menu
- `GET /api/menu` - Get all menu items
- `GET /api/menu/:category` - Get items by category

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get specific order
- `PUT /api/orders/:id` - Update order status

### Contact
- `POST /api/contact` - Submit contact form

### Health
- `GET /api/health` - Check API status

## Customization

### 1. Update Restaurant Logo
Replace the image path in `public/index.html`:
```html
<img src="images/649228985_18043145285547307_1544024651337804590_n.jpg" alt="Logo">
```

### 2. Change Menu Items
Edit the `menuItems` array in `public/js/app.js` with your actual menu.

### 3. Modify Colors
Edit CSS variables in `public/css/style.css`:
```css
:root {
    --primary-orange: #ff8c00;
    --dark-orange: #e67e00;
    --black: #1a1a1a;
    --white: #ffffff;
}
```

### 4. Update Restaurant Info
Edit the info section in `public/index.html` with:
- Opening hours
- Location and address
- Contact phone number
- Map coordinates

### 5. WhatsApp Integration
The website currently opens WhatsApp with pre-filled order message. To send automatic messages:
1. Set up Twilio or Meta Business API
2. Add credentials to `.env` file
3. Update `sendToWhatsApp()` function in `public/js/app.js`

## WhatsApp Integration Guide

### Option 1: Direct WhatsApp (Current Implementation)
- Opens user's WhatsApp app with pre-filled order
- No setup required - works immediately
- Best for small restaurants

### Option 2: Twilio Integration
1. Create Twilio account at https://www.twilio.com
2. Add credentials to `.env`
3. Update backend `/api/send-whatsapp` endpoint
4. Replace WhatsApp function in frontend

### Option 3: Meta Business API
1. Set up Meta Business account
2. Configure WhatsApp Business API
3. Add credentials to `.env`
4. Implement webhook for message delivery

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimization

- Lazy loading of images
- CSS animations for smooth UX
- Local storage for cart persistence
- Responsive grid layouts
- CDN for external resources (Font Awesome, fonts)

## Security Notes

1. **Frontend**: All data stored in browser's local storage
2. **Backend**: Validate all inputs before processing
3. **WhatsApp**: Phone numbers should be validated
4. **Environment**: Keep `.env` file in `.gitignore`
5. **CORS**: Configure based on your domain

## Troubleshooting

### WhatsApp Not Opening
- Make sure phone number format is correct (with country code)
- Check if WhatsApp is installed on device
- On desktop, WhatsApp Web must be synced

### Cart Not Saving
- Check if browser allows local storage
- Clear browser cache and try again
- Check browser's local storage quota

### Backend Not Responding
- Verify server is running: `npm start`
- Check if port 5000 is available
- Check firewall settings
- Check backend console for errors

## Deployment

### Frontend Deployment (Vercel/Netlify)
```bash
# Push public/ folder to your hosting
# Deploy HTML, CSS, JS files as-is
```

### Backend Deployment (Heroku/Railway)
```bash
# Add Procfile to backend folder:
# web: node server.js

# Deploy backend/ folder to Heroku/Railway
```

## Future Enhancements

- [ ] Admin dashboard for order management
- [ ] User authentication system
- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Email notifications
- [ ] Real-time order tracking
- [ ] Table reservation system
- [ ] Recipe/ingredient management
- [ ] Analytics dashboard
- [ ] Multi-language support
- [ ] SMS notifications

## License

MIT License - Feel free to use for personal or commercial projects

## Support

For issues or questions, please create an issue or contact the developer.

---

**Made with ❤️ for Delicious Bites Restaurant**
