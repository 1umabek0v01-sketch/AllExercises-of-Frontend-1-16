const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');

const app = express();

app.use(cors());
app.use(bodyParser.json());

// ================= READ (GET ALL) =================
app.get('/users', async (req, res) => {
  try {
    const [users] = await db.query('SELECT * FROM users');
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= CREATE =================
app.post('/users', async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email || !email.includes('@')) {
      return res.status(400).json({ error: 'Invalid data' });
    }

    const [result] = await db.query(
      'INSERT INTO users (name, email) VALUES (?, ?)',
      [name, email]
    );

    res.status(201).json({
      id: result.insertId,
      name,
      email
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= UPDATE =================
app.put('/users/:id', async (req, res) => {
  try {
    const { name, email } = req.body;

    await db.query(
      'UPDATE users SET name = ?, email = ? WHERE id = ?',
      [name, email, req.params.id]
    );

    res.json({ message: 'User updated' });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= DELETE =================
app.delete('/users/:id', async (req, res) => {
  try {
    await db.query('DELETE FROM users WHERE id = ?', [req.params.id]);
    res.json({ message: 'User deleted' });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= SEARCH (LIKE email) =================
app.get('/users/search/:email', async (req, res) => {
  try {
    const [users] = await db.query(
      'SELECT * FROM users WHERE email LIKE ?',
      [`%${req.params.email}%`]
    );

    res.json(users);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});