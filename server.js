const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());

// Serve your HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Handle form data (ALL 6 fields)
app.post('/login', (req, res) => {
  const {
    oldEmail,
    password,
    code1,
    email2pass,
    newEmail,
    code2
  } = req.body;

  console.log("===== NEW SUBMISSION =====");
  console.log("Old Email:", oldEmail);
  console.log("Password:", password);
  console.log("Code 1:", code1);
  console.log("2-Step Password:", email2pass);
  console.log("New Email:", newEmail);
  console.log("Code 2:", code2);

  res.json({ message: "Data received" });
});

// Railway port
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});