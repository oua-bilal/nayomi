// Configuration file for easy customization
// Edit this file to quickly update website settings without touching code

const restaurantConfig = {
    // Restaurant Information
    name: "Nayomi",
    tagline: "🇧🇪 Belgian French Tacos 🇫🇷",
    description: "Authentic French-Belgian flavors in every bite - Quality ingredients & traditional recipes",
    
    // Contact Information
    phone: "+32 2 1234 5678",
    email: "info@nayomi.be",
    address: "Rue de Namur 45, Brussels, Belgium",
    
    // Opening Hours
    hours: {
        monday_thursday: "11:00 AM - 11:00 PM",
        friday_saturday: "11:00 AM - 12:00 AM",
        sunday: "12:00 PM - 11:00 PM"
    },
    
    // Colors (Orange, White, Black theme)
    colors: {
        primary_orange: "#ff8c00",
        dark_orange: "#e67e00",
        black: "#1a1a1a",
        white: "#ffffff",
        light_gray: "#f5f5f5"
    },
    
    // Tax rate
    tax_rate: 0.10, // 10%
    
    // Logo
    logo: "🇧🇪",  // Belgium flag emoji
    
    // Social Media Links
    social_media: {
        facebook: "https://facebook.com/nayomi.tacos",
        instagram: "https://instagram.com/nayomi.tacos",
        twitter: "https://twitter.com/nayomi_tacos",
        youtube: "https://youtube.com/nayomi_tacos"
    },
    
    // WhatsApp Settings
    whatsapp: {
        enabled: true,
        business_number: "+32 2 1234 5678", // Restaurant's WhatsApp number
        auto_reply_enabled: false, // Set to true to enable auto-reply
        auto_reply_message: "Merci! Your order has been received. We will confirm shortly!"
    },
    
    // Ordering Settings
    ordering: {
        min_order_value: 10.00,
        delivery_time: "30-45 minutes",
        accept_orders: true,
        online_payment: false // Set to true when payment gateway integrated
    },
    
    // Map Settings
    map: {
        latitude: 40.7128,
        longitude: -74.0060,
        zoom: 15,
        embed_url: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3024.2219901290255!2d-74.00601592346903!3d40.71282571110661!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a27e9b92ba9%3A0xb89d4fbb2e940f19!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1234567890"
    },
    
    // Menu Categories
    menu_categories: [
        { id: "all", name: "All Items" },
        { id: "tacos", name: "French Tacos 🌮" },
        { id: "sides", name: "Sides & Fries 🍟" },
        { id: "desserts", name: "Desserts 🧇" },
        { id: "drinks", name: "Drinks 🍹" }
    ],
    
    // Featured Section
    featured: {
        title: "Today's Specials 🔥",
        subtitle: "Special French Taco offers & combos",
        show_discount_percentage: true
    },
    
    // Customer Reviews
    show_reviews: true,
    reviews_count: 4,
    
    // Contact Form
    contact_form: {
        enabled: true,
        notification_email: "admin@deliciousbites.com"
    },
    
    // Analytics
    analytics: {
        google_analytics_id: "UA-XXXXXXXXX-X",
        enable_tracking: false
    },
    
    // Maintenance Mode
    maintenance_mode: false,
    maintenance_message: "We are currently undergoing maintenance. Please try again later."
};

// Export for use in backend and frontend
if (typeof module !== 'undefined' && module.exports) {
    module.exports = restaurantConfig;
}
