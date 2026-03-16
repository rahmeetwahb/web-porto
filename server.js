const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); // Mengizinkan akses dari port frontend (8080)
app.use(express.json());

// Simulasi Database Sederhana
let inquiries = [];

// Endpoint: Menerima pesan dari Form Kontak
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;

    // Validasi sederhana
    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: "Mohon isi semua bidang (Nama, Email, dan Pesan)."
        });
    }

    // Data yang diterima
    const newInquiry = {
        id: inquiries.length + 1,
        name,
        email,
        message,
        status: 'Unread',
        timestamp: new Date().toLocaleString()
    };

    inquiries.push(newInquiry);

    // Log di terminal (Cocok untuk dipantau di Docker logs)
    console.log(`\x1b[36m%s\x1b[0m`, `--- Pesan Baru Masuk (Startup Leads) ---`);
    console.log(`Dari   : ${name} <${email}>`);
    console.log(`Pesan  : ${message}`);
    console.log(`Waktu  : ${newInquiry.timestamp}`);

    res.status(200).json({
        success: true,
        message: `Halo ${name}, pesan Anda telah kami terima. Tim teknis kami akan segera menghubungi Anda!`
    });
});

// Endpoint: Melihat semua pesan (Untuk Dashboard Admin nantinya)
app.get('/api/admin/leads', (req, res) => {
    res.json(inquiries);
});

app.listen(PORT, () => {
    console.log(`
    ==========================================
    🚀 STARTUP BACKEND RUNNING
    📍 URL: http://localhost:${PORT}
    🛠️  Status: Ready to receive client leads
    ==========================================
    `);
});