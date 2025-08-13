const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Working hours middleware (Mon-Fri, 9-17)
app.use((req, res, next) => {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();
  
  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) next();
  else res.send(`
    <style>
      body { font-family: Arial; text-align: center; margin-top: 50px; }
      h1 { color: #d9534f; }
    </style>
    <h1>We're Closed</h1>
    <p>Our website is available Monday-Friday, 9AM to 5PM.</p>
  `);
});

// Static files (CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'views', 'home.html')));
app.get('/our-services', (req, res) => res.sendFile(path.join(__dirname, 'views', 'services.html')));
app.get('/contact-us', (req, res) => res.sendFile(path.join(__dirname, 'views', 'contact.html')));

app.listen(port, () => console.log(`Server running on http://localhost:${port}`));