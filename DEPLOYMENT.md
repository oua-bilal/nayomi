# Deployment Guide - Delicious Bites Restaurant Website

## 🌍 Deployment Options

### Option 1: FREE Hosting (Recommended for Getting Started)

#### Frontend Deployment - Vercel (Easiest)

1. **Sign up at Vercel:**
   - Go to https://vercel.com
   - Sign up with GitHub account (recommended)

2. **Deploy:**
   - Upload the `public` folder to Vercel
   - Get instant live URL
   - Automatic updates on Git push

**Result:** Your website at `https://your-domain.vercel.app`

#### Frontend Deployment - Netlify

1. **Sign up at Netlify:**
   - Go to https://netlify.com
   - Connect GitHub account

2. **Deploy:**
   - Drag and drop `public` folder
   - Or connect GitHub repository
   - Automatic deployments

**Result:** Your website at `https://your-domain.netlify.app`

#### Backend Deployment - Railway.app (FREE with Postgres)

1. **Sign up at Railway:**
   - Go to https://railway.app
   - Sign up with GitHub

2. **Deploy:**
   ```bash
   # In backend folder
   npm install
   # Push to GitHub
   ```
   - Connect repository to Railway
   - Select backend folder
   - Deploy automatically

**Result:** API at `https://your-app.railway.app`

#### Backend Deployment - Render.com (FREE)

1. **Sign up at Render:**
   - Go to https://render.com
   - Connect GitHub

2. **Create Web Service:**
   - Select backend repository
   - Build command: `npm install`
   - Start command: `node server.js`
   - Deploy

**Result:** API at `https://your-api.onrender.com`

---

### Option 2: PAID Hosting (Professional)

#### Backend Deployment - Heroku

1. **Install Heroku CLI:**
   ```bash
   # Download from https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Deploy:**
   ```bash
   cd restaurant-website/backend
   heroku login
   heroku create your-restaurant-api
   git push heroku main
   ```

3. **Set Environment Variables:**
   ```bash
   heroku config:set WHATSAPP_API_TOKEN=your_token
   ```

**Result:** API at `https://your-restaurant-api.herokuapp.com`

#### Full Stack - AWS

1. **Frontend:**
   - Upload to S3 bucket
   - Use CloudFront for CDN
   - Custom domain setup

2. **Backend:**
   - Deploy to EC2 or Elastic Beanstalk
   - RDS for database
   - Environment configuration

#### Full Stack - DigitalOcean

1. **Create Droplet:**
   - Ubuntu 20.04 or newer
   - 1GB+ RAM

2. **Deploy:**
   ```bash
   # SSH into server
   ssh root@your_droplet_ip
   
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
   sudo apt-get install -y nodejs
   
   # Clone repository
   git clone https://github.com/your-repo/restaurant-website
   cd restaurant-website
   
   # Install and run
   npm install
   npm start
   ```

3. **Setup Nginx:**
   - Reverse proxy for Node.js
   - SSL certificate with Let's Encrypt
   - Domain configuration

---

## 📋 Pre-Deployment Checklist

### Code Preparation
- [ ] Test website locally
- [ ] Update all restaurant information
- [ ] Replace logo with your actual logo
- [ ] Verify all menu items and prices
- [ ] Test WhatsApp integration
- [ ] Check all links and social media
- [ ] Verify contact information
- [ ] Test contact form
- [ ] Update opening hours

### Configuration
- [ ] Set correct API endpoints
- [ ] Configure environment variables
- [ ] Update .env file
- [ ] Set database credentials (if using)
- [ ] Configure CORS origins
- [ ] Set up SSL/HTTPS

### Backend
- [ ] Install all dependencies: `npm install`
- [ ] Test backend locally: `npm start`
- [ ] Verify API endpoints: `GET /api/health`
- [ ] Test order creation
- [ ] Test WhatsApp endpoint
- [ ] Set up database (if not using in-memory)

### Frontend
- [ ] Minify CSS and JavaScript
- [ ] Optimize images
- [ ] Test responsive design
- [ ] Test on mobile devices
- [ ] Test on different browsers
- [ ] Verify all images load
- [ ] Check console for errors
- [ ] Test form submissions
- [ ] Test cart functionality
- [ ] Test WhatsApp button

### Performance
- [ ] Lighthouse audit (should be 80+)
- [ ] Page load time under 3 seconds
- [ ] Minified assets
- [ ] Compression enabled
- [ ] Caching configured

### Security
- [ ] No hardcoded credentials
- [ ] .env file not committed
- [ ] SSL/HTTPS enabled
- [ ] CORS properly configured
- [ ] Input validation active
- [ ] Error messages don't expose secrets

---

## 🚀 Step-by-Step Deployment (Vercel + Railway)

### Step 1: Prepare Repository (GitHub)

```bash
# Initialize git (if not already)
git init

# Add files
git add .

# Commit
git commit -m "Initial commit: Restaurant website"

# Create GitHub repository and push
git remote add origin https://github.com/YOUR_USERNAME/restaurant-website
git branch -M main
git push -u origin main
```

### Step 2: Deploy Frontend (Vercel)

1. Go to https://vercel.com/dashboard
2. Click "New Project"
3. Import GitHub repository
4. Set root directory: `public`
5. Deploy

### Step 3: Deploy Backend (Railway)

1. Go to https://railway.app/dashboard
2. Create new project
3. Connect GitHub repository
4. Add environment variables in settings
5. Deploy

### Step 4: Connect Frontend to Backend

**Update in `public/js/app.js`:**
```javascript
// Change from:
const API_URL = 'http://localhost:5000/api';

// To:
const API_URL = 'https://your-api.railway.app/api';
```

### Step 5: Update CORS

**In `backend/server.js`:**
```javascript
app.use(cors({
    origin: 'https://your-app.vercel.app',
    credentials: true
}));
```

### Step 6: Redeploy Both

- Commit changes to GitHub
- Vercel auto-deploys on push
- Railway auto-deploys on push

---

## 🔗 Custom Domain Setup

### With Vercel

1. Go to project settings → Domains
2. Add your domain
3. Follow DNS instructions
4. Auto SSL certificate

### With Railway + Namecheap

1. Railway project settings → Domain
2. Add domain
3. In Namecheap DNS:
   - Add CNAME record pointing to Railway
4. Wait 24 hours for propagation

### Full Custom Domain Flow

```
Your Domain (GoDaddy/Namecheap)
         ↓ (DNS CNAME)
Vercel Frontend (your-domain.com)
         ↓ (API calls to)
Railway Backend (api.your-domain.com)
```

---

## 📊 Monitoring & Maintenance

### Monitor Website Health

```bash
# Check backend endpoint
curl https://api.your-domain.com/api/health
```

### View Logs

**Vercel:**
- Dashboard → Project → Deployments → View Logs

**Railway:**
- Dashboard → Project → Logs tab

### Update Website

1. Make changes to code
2. Commit and push to GitHub
3. Automatic deployment
4. Verify live changes

---

## 🔐 HTTPS & SSL Certificate

### Vercel (Automatic)
- SSL automatically enabled
- Free certificate via Let's Encrypt
- Auto-renewal

### Railway (Automatic)
- SSL automatically enabled
- Free certificate via Let's Encrypt
- Auto-renewal

### Custom Server (Let's Encrypt)
```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-nginx

# Generate certificate
sudo certbot certonly --nginx -d your-domain.com

# Setup auto-renewal
sudo systemctl enable certbot.timer
```

---

## 💾 Backup & Recovery

### Code Backup
- GitHub repository = main backup
- Automatic version control
- Branch protection rules

### Database Backup (if using)
- Railway automatic backups
- AWS RDS automated backups
- Manual exports recommended

### Configuration Backup
```bash
# Backup .env file (LOCALLY ONLY!)
cp .env .env.backup

# Never commit .env to Git!
```

---

## 🐛 Troubleshooting Deployment

### Website Shows 404

**Solution:**
- Check if frontend deployed correctly
- Verify build directory is `public`
- Check domain DNS settings
- Wait 24 hours for DNS propagation

### API Not Responding

**Solution:**
- Check backend deployed
- Verify API URL in frontend
- Check CORS configuration
- View backend logs

### WhatsApp Not Working

**Solution:**
- Check phone number format
- Verify WhatsApp endpoint
- Check network connectivity
- Test with different device

### Images Not Loading

**Solution:**
- Verify image paths are correct
- Check image file exists
- Verify CDN configuration
- Check image file size

### Database Connection Error

**Solution:**
- Verify connection string
- Check credentials in .env
- Verify firewall allows connection
- Check database is running

---

## 📈 Performance Optimization

### Frontend
```bash
# Compress images
npm install -g imagemin-cli
imagemin public/images/*.jpg --out-dir=public/images

# Minify CSS
npx csso public/css/style.css -o public/css/style.min.css

# Minify JavaScript
npx terser public/js/app.js -o public/js/app.min.js
```

### Backend
- Enable compression: `npm install compression`
- Database indexing
- Query optimization
- Caching strategy

### Serving
- Enable CDN
- Gzip compression
- Browser caching
- Image optimization

---

## 📞 Support URLs

**Your Live Websites:**
- Frontend: `https://your-domain.com`
- Admin: `https://your-domain.com/admin.html`
- API: `https://api.your-domain.com/api/health`

**Service Dashboards:**
- Vercel: https://vercel.com/dashboard
- Railway: https://railway.app/dashboard
- GitHub: https://github.com/dashboard

---

## ✅ Post-Deployment Verification

- [ ] Website loads without errors
- [ ] Menu displays correctly
- [ ] Images load properly
- [ ] Add to cart works
- [ ] Checkout process works
- [ ] WhatsApp integration works
- [ ] Contact form works
- [ ] Admin dashboard works
- [ ] Mobile version responsive
- [ ] Performance is acceptable (< 3s load time)
- [ ] No console errors
- [ ] SSL certificate valid
- [ ] Domain points correctly
- [ ] Email notifications work (if configured)

---

## 🎉 You're Live!

Congratulations! Your restaurant website is now live and ready to take orders! 

**Next Steps:**
1. Share website link on social media
2. Update Google Business Profile
3. Get customer reviews
4. Monitor orders and feedback
5. Continuously improve menu and service

**Keep checking:**
- Website uptime
- Order flow
- Customer feedback
- Performance metrics
- Error logs

---

**Need Help?**
- Check GitHub Issues
- Review documentation
- Test locally first
- Check service status pages
- Reach out to service support

**Good Luck!** 🍽️✨
