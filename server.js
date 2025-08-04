const express = require('express');
const multer = require('multer');
const { Pool } = require('pg');
const cors = require('cors');
const path = require('path');

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// PostgreSQL connection
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'cewa_db',
  password: 'hitesh',
  port: 5432
});

// Multer setup for uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// ✅ FORM SUBMISSION - membership_applications
app.post('/submit', upload.fields([
  { name: 'employmentProof' },
  { name: 'residenceProof' },
  { name: 'dobProof' },
  { name: 'ddCheque' },
  { name: 'photos' }
]), async (req, res) => {
  try {
    const {
      name,
      fatherName,
      permanentAddress,
      correspondenceAddress,
      designation,
      mobile,
      email,
      dob,
      membership_type,
      dd_details,
      proposer,
      place,
      date
    } = req.body;

    const agree = req.body.agree === 'on';

    const query = `
      INSERT INTO membership_applications
      (name, father_name, permanent_address, correspondence_address, designation, mobile, email, dob, membership_type, dd_details, proposer, place, date, agree)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
      RETURNING id;
    `;

    const values = [
      name, fatherName, permanentAddress, correspondenceAddress,
      designation, mobile, email, dob, membership_type,
      dd_details, proposer, place, date, agree
    ];

    const result = await pool.query(query, values);
    res.json({ message: 'Form submitted successfully!', id: result.rows[0].id });

  } catch (error) {
    console.error('Error inserting data:', error);
    res.status(500).json({ message: 'Error saving form data.' });
  }
});

// ✅ LOGIN - admin from `users`, member from `members`
app.post('/login', async (req, res) => {
  const { phone, password, role } = req.body;

  try {
    let result;

    if (role === 'admin') {
      result = await pool.query(
        'SELECT * FROM users WHERE phone = $1 AND password = $2',
        [phone, password]
      );
    } else if (role === 'member') {
      result = await pool.query(
        'SELECT * FROM members WHERE phone = $1 AND password = $2',
        [phone, password]
      );
    } else {
      return res.status(400).json({ success: false, error: 'Invalid role' });
    }

    if (result.rows.length === 0) {
      return res.status(401).json({ success: false, error: 'Invalid credentials' });
    }

    const user = result.rows[0];
    const redirectTo = role === 'admin' ? 'admin-dashboard.html' : 'member-dashboard.html';

    res.json({
      success: true,
      redirectTo,
      user: {
        name: user.name || '',
        phone: user.phone,
        email: user.email || ''
      }
    });

  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

// ✅ ADMIN - fetch all form submissions
app.get('/admin/members', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM membership_applications ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching applications:', err);
    res.status(500).json({ error: 'Failed to fetch applications' });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`🚀 Server is running at http://localhost:${port}`);
});
