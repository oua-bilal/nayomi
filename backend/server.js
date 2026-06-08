const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('../public'));

// Sample menu data
const menuItems = [
    { id: 1, name: "Garlic Bread", category: "appetizers", price: 5.99, description: "Crispy bread with garlic butter" },
    { id: 2, name: "Grilled Salmon", category: "main", price: 18.99, description: "Fresh salmon fillet" },
    { id: 3, name: "Chocolate Cake", category: "desserts", price: 6.99, description: "Rich chocolate cake" },
    { id: 4, name: "Coca Cola", category: "drinks", price: 2.99, description: "Classic refreshing cola" }
];

// Orders database (in-memory for demo)
const orders = [];

// Routes

// Get all menu items
app.get('/api/menu', (req, res) => {
    res.json(menuItems);
});

// Get menu by category
app.get('/api/menu/:category', (req, res) => {
    const { category } = req.params;
    const filtered = menuItems.filter(item => item.category === category);
    res.json(filtered);
});

// Create order
app.post('/api/orders', (req, res) => {
    try {
        const { customerName, customerPhone, customerAddress, customerNotes, items, total } = req.body;

        if (!customerName || !customerPhone || !customerAddress || !items) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const order = {
            id: orders.length + 1,
            customerName,
            customerPhone,
            customerAddress,
            customerNotes,
            items,
            total,
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        orders.push(order);

        res.status(201).json({
            success: true,
            message: 'Order created successfully',
            order
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all orders (for admin panel)
app.get('/api/orders', (req, res) => {
    res.json(orders);
});

// Get specific order
app.get('/api/orders/:id', (req, res) => {
    const order = orders.find(o => o.id === parseInt(req.params.id));
    if (!order) {
        return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
});

// Update order status
app.put('/api/orders/:id', (req, res) => {
    try {
        const order = orders.find(o => o.id === parseInt(req.params.id));
        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }

        const { status } = req.body;
        if (status) {
            order.status = status;
        }

        res.json({
            success: true,
            message: 'Order updated',
            order
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Send WhatsApp message (webhook endpoint for WhatsApp API)
app.post('/api/send-whatsapp', (req, res) => {
    try {
        const { phone, message } = req.body;

        if (!phone || !message) {
            return res.status(400).json({ error: 'Phone and message are required' });
        }

        // Here you would integrate with WhatsApp API or Twilio
        // For now, we'll just log and return success
        console.log(`WhatsApp message to ${phone}: ${message}`);

        res.json({
            success: true,
            message: 'Message sent successfully'
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Contact form submission
app.post('/api/contact', (req, res) => {
    try {
        const { name, email, phone, message } = req.body;

        if (!name || !email || !phone || !message) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        // Here you would save to database or send email
        console.log('Contact form submission:', { name, email, phone, message });

        res.json({
            success: true,
            message: 'Contact form submitted successfully'
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Restaurant API is running',
        timestamp: new Date().toISOString()
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
    console.log(`
    ╔════════════════════════════════════════╗
    ║   Delicious Bites Restaurant API       ║
    ║   Server running on port ${PORT}       ║
    ║   http://localhost:${PORT}              ║
    ╚════════════════════════════════════════╝
    `);
});

module.exports = app;
