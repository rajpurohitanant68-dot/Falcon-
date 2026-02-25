const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

// Sample API routes
app.get('/api/health', (req, res) => {
    res.json({ status: 'Backend is running successfully!' });
});

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    
    if (username === "admin" && password === "admin123") {
        return res.json({ success: true, message: "Login successful" });
    }
    
    res.status(401).json({ success: false, message: "Invalid credentials" });
});

app.get('/api/users', (req, res) => {
    res.json([
        { id: 1, name: "John Doe", email: "john@example.com" },
        { id: 2, name: "Jane Smith", email: "jane@example.com" }
    ]);
});

// Serve main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'web.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});