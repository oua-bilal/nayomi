# Quick Reference Guide - Delicious Bites Restaurant Website

## 🎯 Most Common Tasks

### Update Restaurant Name
**File:** `public/index.html`
- Search for "Delicious Bites"
- Replace with your restaurant name (appears ~10 times)

### Update Phone Number
**File:** `public/index.html`
- Search for "+1 (555) 123-4567"
- Replace with your phone number

### Update Address
**File:** `public/index.html`
- Search for "123 Gourmet Street"
- Update with your restaurant address

### Change Color Theme
**File:** `public/css/style.css` (Lines 9-15)
```css
:root {
    --primary-orange: #ff8c00;    /* Change primary color */
    --dark-orange: #e67e00;       /* Change hover color */
}
```

### Add Menu Item
**File:** `public/js/app.js` (Lines 1-50)
```javascript
{
    id: 13,
    name: "Your Dish Name",
    category: "main",
    price: 15.99,
    description: "Delicious description",
    image: "https://your-image-url.jpg"
}
```

### Update Opening Hours
**File:** `public/index.html` (Search "Opening Hours")
- Change Monday-Thursday time
- Change Friday-Saturday time
- Change Sunday time

### Replace Logo
**File:** `public/images/` folder
- Upload your logo as `649228985_18043145285547307_1544024651337804590_n.jpg`
- Or update path in `public/index.html` line 22

### Update Social Media Links
**File:** `public/index.html` (Search "social-links")
```html
<a href="YOUR_FACEBOOK_URL" class="social-link">
<a href="YOUR_INSTAGRAM_URL" class="social-link">
```

### Change WhatsApp Number
**File:** `public/js/app.js` (Function: `sendToWhatsApp`)
- Update phone number format to include country code

### Update Contact Email
**File:** `public/index.html`
- Search for "info@deliciousbites.com"
- Replace with your email

---

## 🔧 Customization Locations

| What to Change | File | Line/Section |
|---|---|---|
| Restaurant name | `public/index.html` | Header, footer |
| Logo | `public/images/` | Logo image file |
| Colors | `public/css/style.css` | Lines 9-15 |
| Menu items | `public/js/app.js` | Lines 1-50 |
| Hours | `public/index.html` | Info section |
| Address | `public/index.html` | Info section |
| Phone | `public/index.html` | Throughout |
| Social media | `public/index.html` | Footer section |
| WhatsApp | `public/js/app.js` | `sendToWhatsApp()` |
| Contact email | `public/index.html` | Footer |
| Hero image | `public/css/style.css` | Hero section |
| API URL | `public/js/app.js` | Line top |

---

## 📝 File Guide

### Frontend Files
```
public/
├── index.html          # Main website page
├── admin.html          # Admin dashboard
├── css/
│   └── style.css       # All styling and colors
└── js/
    └── app.js          # Menu, cart, WhatsApp logic
```

### Backend Files
```
backend/
├── server.js           # Express API server
├── package.json        # Dependencies
├── .env                # Environment variables
└── Procfile            # Deployment config
```

### Documentation
```
├── README.md           # Full documentation
├── SETUP.md            # Quick start guide
├── FEATURES.md         # Feature checklist
├── DEPLOYMENT.md       # Deployment guide
└── config.js           # Configuration file
```

---

## 🚀 Running Locally

### Start Frontend Only
```bash
# In project root
# Option 1: With Python
python -m http.server 8000
# Visit: http://localhost:8000/public/

# Option 2: With Node http-server
npx http-server public -p 8000
```

### Start Backend Only
```bash
cd backend
npm install
npm start
# API runs at http://localhost:5000
```

### Start Both
```bash
# Terminal 1: Backend
cd backend
npm start

# Terminal 2: Frontend
npx http-server public -p 8000
```

---

## 🧪 Testing Checklist

### Before Going Live
- [ ] Test on Chrome/Firefox/Safari
- [ ] Test on iPhone/Android
- [ ] Test add to cart
- [ ] Test checkout
- [ ] Test WhatsApp send
- [ ] Verify phone number format
- [ ] Test admin dashboard
- [ ] Check all images load
- [ ] Verify all links work
- [ ] Test contact form

---

## 🐛 Common Issues & Fixes

### Issue: WhatsApp Not Opening
**Fix:** 
- Add country code to phone (+1, +44, etc.)
- Use format: +15551234567

### Issue: Images Not Showing
**Fix:**
- Use full URLs: https://example.com/image.jpg
- Or use relative paths from public folder

### Issue: Cart Not Saving
**Fix:**
- Check if localStorage is enabled
- Try incognito/private browsing
- Clear browser cache

### Issue: Backend Won't Start
**Fix:**
```bash
npm cache clean --force
rm -rf node_modules
npm install
npm start
```

### Issue: Port 5000 Already in Use
**Fix:**
```bash
# Change PORT in .env
PORT=5001
```

### Issue: CORS Error
**Fix:**
- Update frontend API_URL to match backend URL
- Check CORS configuration in server.js

---

## 📱 Mobile Optimization Tips

- Test on real mobile devices
- Use Chrome DevTools mobile emulation
- Check touch targets are 44x44px minimum
- Verify keyboard shows on input fields
- Test orientations (portrait/landscape)
- Check loading speed on 4G

---

## ⚡ Performance Tips

1. **Optimize Images:**
   - Use JPG for photos
   - Use PNG for icons
   - Compress with tinypng.com

2. **Minimize CSS/JS:**
   - Use minified versions
   - Remove unused code
   - Lazy load images

3. **Caching:**
   - Enable browser caching
   - Use CDN for static files
   - Minimize API calls

4. **Database:**
   - Add indexes
   - Optimize queries
   - Cache frequent requests

---

## 🔐 Security Checklist

- [ ] No passwords in code
- [ ] .env file in .gitignore
- [ ] HTTPS enabled
- [ ] Input validation working
- [ ] CORS restricted
- [ ] Rate limiting (optional)
- [ ] Error messages safe
- [ ] No sensitive logs

---

## 📊 Monitoring

### Health Check
```bash
# Test API is running
curl http://localhost:5000/api/health
```

### View Logs
```bash
# Backend logs (in terminal running npm start)
# Frontend: Check browser console (F12)
```

### Database Queries
```bash
# Monitor in admin dashboard
http://localhost:8000/public/admin.html
```

---

## 🔄 Update Process

1. **Make changes** to code files
2. **Test locally** with `npm start`
3. **Commit to Git:** `git add . && git commit -m "message"`
4. **Push to GitHub:** `git push origin main`
5. **Auto-deploy:** Vercel/Railway auto-deploy
6. **Verify live:** Check website is updated

---

## 💡 Useful Commands

### Backend Commands
```bash
# Install dependencies
npm install

# Start server
npm start

# Start with auto-reload
npm run dev

# Clear npm cache
npm cache clean --force

# Update packages
npm update
```

### Git Commands
```bash
# Check status
git status

# Add all changes
git add .

# Commit
git commit -m "Description of changes"

# Push to GitHub
git push origin main

# Pull latest
git pull origin main

# Check logs
git log --oneline
```

### Terminal Commands
```bash
# Navigate to folder
cd restaurant-website

# List files
ls -la

# Create folder
mkdir foldername

# Remove file
rm filename

# View file content
cat filename

# Edit file
nano filename
```

---

## 📞 Useful Links

- **Local Testing:** http://localhost:8000/public/
- **Admin Panel:** http://localhost:8000/public/admin.html
- **API Health:** http://localhost:5000/api/health
- **GitHub:** https://github.com/dashboard
- **Vercel:** https://vercel.com/dashboard
- **Railway:** https://railway.app/dashboard

---

## ✅ Pre-Launch Checklist

- [ ] All restaurant info updated
- [ ] Logo replaced
- [ ] Menu items added/updated
- [ ] Prices verified
- [ ] Opening hours correct
- [ ] Contact info accurate
- [ ] Social media links updated
- [ ] WhatsApp number set
- [ ] Images all load
- [ ] Mobile responsive
- [ ] No console errors
- [ ] Performance acceptable
- [ ] Forms working
- [ ] Backend tested
- [ ] Admin dashboard working

---

## 🎉 Launch Checklist

- [ ] Deploy to Vercel
- [ ] Deploy to Railway
- [ ] Connect custom domain
- [ ] Enable HTTPS
- [ ] Test live website
- [ ] Share on social media
- [ ] Update Google Business
- [ ] Monitor for issues
- [ ] Collect feedback
- [ ] Make improvements

---

**Need Help?** Check the main documentation files or review the code comments!
