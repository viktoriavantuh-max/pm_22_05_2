const express = require('express');
const cors = require('cors');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

const FILE = 'data.json';

app.get('/api/data', (req, res) => {
  fs.readFile(FILE, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ error: 'Помилка читання' });
    }
    res.json(JSON.parse(data));
  });
});

app.post('/api/data', (req, res) => {
  fs.writeFile(FILE, JSON.stringify(req.body, null, 2), (err) => {
    if (err) {
      return res.status(500).json({ error: 'Помилка запису' });
    }
    res.json({ message: 'OK' });
  });
});

app.listen(3000, () => {
  console.log('Server працює на http://localhost:3000/api/data');
});