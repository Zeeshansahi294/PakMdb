const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve static frontend files from the public folder
app.use(express.static(path.join(__dirname, '..', 'public')));

// Configure multer storage for direct PC poster file uploads
const posterStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', 'public', 'posters'));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const cleanName = path.basename(file.originalname, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
    cb(null, `media_${req.params.id}_${Date.now()}_${cleanName}${ext}`);
  }
});

const uploadPoster = multer({
  storage: posterStorage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowed = ['.jpg', '.jpeg', '.png', '.webp'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files (.jpg, .jpeg, .png, .webp) are allowed!'));
    }
  }
});

// --------------------------------------------------------------------
// 1. GET /api/media - Catalog list with filters and sorting
// --------------------------------------------------------------------
app.get('/api/media', (req, res) => {
  try {
    const { search, channel, genre, type, sort } = req.query;

    let sql = `
      SELECT 
        m.media_id,
        m.title,
        m.release_date,
        m.synopsis,
        m.media_type,
        m.poster_url,
        m.backdrop_url,
        m.trailer_url,
        d.channel,
        d.total_episodes,
        mov.duration,
        mov.box_office,
        ph.house_name,
        l.language_name,
        ROUND(AVG(r.rating_score), 1) AS average_rating,
        COUNT(DISTINCT r.review_id) AS total_reviews,
        GROUP_CONCAT(DISTINCT g.genre_name) AS genres
      FROM Media m
      JOIN ProductionHouse ph ON m.house_id = ph.house_id
      JOIN Language l ON m.language_id = l.language_id
      LEFT JOIN Drama d ON m.media_id = d.media_id
      LEFT JOIN Movie mov ON m.media_id = mov.media_id
      LEFT JOIN Review r ON m.media_id = r.media_id
      LEFT JOIN Media_Genre mg ON m.media_id = mg.media_id
      LEFT JOIN Genre g ON mg.genre_id = g.genre_id
      WHERE 1=1
    `;

    const params = [];

    if (type && type !== 'All') {
      sql += ` AND m.media_type = ?`;
      params.push(type);
    }

    if (channel && channel !== 'All') {
      sql += ` AND d.channel = ?`;
      params.push(channel);
    }

    if (genre && genre !== 'All') {
      sql += ` AND m.media_id IN (
        SELECT mg2.media_id FROM Media_Genre mg2 
        JOIN Genre g2 ON mg2.genre_id = g2.genre_id 
        WHERE g2.genre_name = ?
      )`;
      params.push(genre);
    }

    if (search && search.trim() !== '') {
      sql += ` AND (m.title LIKE ? OR m.synopsis LIKE ?)`;
      params.push(`%${search.trim()}%`, `%${search.trim()}%`);
    }

    sql += ` GROUP BY m.media_id`;

    // Sorting
    if (sort === 'rating_desc') {
      sql += ` ORDER BY average_rating DESC NULLS LAST, total_reviews DESC`;
    } else if (sort === 'release_newest') {
      sql += ` ORDER BY m.release_date DESC`;
    } else if (sort === 'release_oldest') {
      sql += ` ORDER BY m.release_date ASC`;
    } else if (sort === 'title_asc') {
      sql += ` ORDER BY m.title ASC`;
    } else {
      sql += ` ORDER BY average_rating DESC NULLS LAST, m.release_date DESC`;
    }

    const media = db.query(sql, params);

    // Format genres as array
    const formatted = media.map(item => ({
      ...item,
      genres: item.genres ? item.genres.split(',') : []
    }));

    res.json(formatted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --------------------------------------------------------------------
// 2. GET /api/media/:id - Detailed media information
// --------------------------------------------------------------------
app.get('/api/media/:id', (req, res) => {
  try {
    const { id } = req.params;

    // Base media details
    const media = db.get(`
      SELECT 
        m.media_id,
        m.title,
        m.release_date,
        m.synopsis,
        m.media_type,
        m.poster_url,
        m.backdrop_url,
        m.trailer_url,
        d.channel,
        d.total_episodes,
        mov.duration,
        mov.box_office,
        ph.house_id,
        ph.house_name,
        ph.established_year,
        l.language_id,
        l.language_name,
        ROUND(AVG(r.rating_score), 1) AS average_rating,
        COUNT(DISTINCT r.review_id) AS total_reviews
      FROM Media m
      JOIN ProductionHouse ph ON m.house_id = ph.house_id
      JOIN Language l ON m.language_id = l.language_id
      LEFT JOIN Drama d ON m.media_id = d.media_id
      LEFT JOIN Movie mov ON m.media_id = mov.media_id
      LEFT JOIN Review r ON m.media_id = r.media_id
      WHERE m.media_id = ?
      GROUP BY m.media_id
    `, [id]);

    if (!media) {
      return res.status(404).json({ error: 'Media not found' });
    }

    // Associated Genres
    const genres = db.query(`
      SELECT g.genre_id, g.genre_name
      FROM Genre g
      JOIN Media_Genre mg ON g.genre_id = mg.genre_id
      WHERE mg.media_id = ?
    `, [id]);

    // Cast and Crew Roles
    const cast = db.query(`
      SELECT 
        p.prof_id,
        p.first_name,
        p.last_name,
        p.dob,
        p.image_url,
        ro.role_type,
        ro.character_name
      FROM Role ro
      JOIN Professional p ON ro.prof_id = p.prof_id
      WHERE ro.media_id = ?
      ORDER BY 
        CASE ro.role_type 
          WHEN 'Actor' THEN 1 
          WHEN 'Director' THEN 2 
          WHEN 'Writer' THEN 3 
          ELSE 4 
        END,
        p.first_name ASC
    `, [id]);

    // Awards
    const awards = db.query(`
      SELECT award_id, award_name, category, year
      FROM Award
      WHERE media_id = ?
      ORDER BY year DESC
    `, [id]);

    // Episodes
    const episodes = db.query(`
      SELECT episode_id, episode_number, episode_title, on_air_date
      FROM Episode
      WHERE media_id = ?
      ORDER BY episode_number ASC
    `, [id]);

    // Student Reviews
    const reviews = db.query(`
      SELECT 
        r.review_id,
        r.user_id,
        u.username,
        u.email,
        r.rating_score,
        r.review_text,
        r.review_date
      FROM Review r
      JOIN User u ON r.user_id = u.user_id
      WHERE r.media_id = ?
      ORDER BY r.review_date DESC
    `, [id]);

    res.json({
      ...media,
      genres,
      cast,
      awards,
      episodes,
      reviews
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --------------------------------------------------------------------
// 3. POST /api/reviews - Add or update student review
// --------------------------------------------------------------------
app.post('/api/reviews', (req, res) => {
  try {
    const { media_id, user_id, rating_score, review_text } = req.body;

    if (!media_id || !user_id || !rating_score || !review_text) {
      return res.status(400).json({ error: 'Missing required review fields' });
    }

    const score = parseInt(rating_score, 10);
    if (isNaN(score) || score < 1 || score > 10) {
      return res.status(400).json({ error: 'Rating score must be an integer between 1 and 10' });
    }

    // Upsert review (SQLite syntax)
    db.run(`
      INSERT INTO Review (user_id, media_id, rating_score, review_text, review_date)
      VALUES (?, ?, ?, ?, datetime('now'))
      ON CONFLICT(user_id, media_id) DO UPDATE SET
        rating_score = excluded.rating_score,
        review_text = excluded.review_text,
        review_date = datetime('now')
    `, [user_id, media_id, score, review_text.trim()]);

    // Return newly updated ratings summary
    const stats = db.get(`
      SELECT ROUND(AVG(rating_score), 1) AS average_rating, COUNT(review_id) AS total_reviews
      FROM Review WHERE media_id = ?
    `, [media_id]);

    res.json({ success: true, stats, message: 'Review saved successfully!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --------------------------------------------------------------------
// 4a. POST /api/media/:id/upload-poster - Direct local poster upload from PC
// --------------------------------------------------------------------
app.post('/api/media/:id/upload-poster', uploadPoster.single('poster'), (req, res) => {
  try {
    const { id } = req.params;
    if (!req.file) {
      return res.status(400).json({ error: 'No image file uploaded' });
    }

    const savedUrl = `/posters/${req.file.filename}`;
    db.run('UPDATE Media SET poster_url = ? WHERE media_id = ?', [savedUrl, id]);

    const updated = db.get('SELECT media_id, title, poster_url, backdrop_url FROM Media WHERE media_id = ?', [id]);
    res.json({
      success: true,
      poster_url: savedUrl,
      updated,
      message: 'Poster uploaded and updated successfully!'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --------------------------------------------------------------------
// 4b. PUT /api/media/:id/poster - Easily update / paste poster image URL
// --------------------------------------------------------------------
app.put('/api/media/:id/poster', (req, res) => {
  try {
    const { id } = req.params;
    const { poster_url, backdrop_url } = req.body;

    if (!poster_url && !backdrop_url) {
      return res.status(400).json({ error: 'Please provide poster_url or backdrop_url' });
    }

    if (poster_url && backdrop_url) {
      db.run('UPDATE Media SET poster_url = ?, backdrop_url = ? WHERE media_id = ?', [poster_url.trim(), backdrop_url.trim(), id]);
    } else if (poster_url) {
      db.run('UPDATE Media SET poster_url = ? WHERE media_id = ?', [poster_url.trim(), id]);
    } else {
      db.run('UPDATE Media SET backdrop_url = ? WHERE media_id = ?', [backdrop_url.trim(), id]);
    }

    const updated = db.get('SELECT media_id, title, poster_url, backdrop_url FROM Media WHERE media_id = ?', [id]);
    res.json({ success: true, updated, message: 'Image URLs updated successfully!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --------------------------------------------------------------------
// 5. POST /api/media - Insert new Drama or Movie (Expand to 100 entries)
// --------------------------------------------------------------------
app.post('/api/media', (req, res) => {
  try {
    const {
      title,
      media_type,
      release_date,
      synopsis,
      house_id,
      language_id,
      channel,
      total_episodes,
      duration,
      box_office,
      genre_ids,
      poster_url,
      backdrop_url,
      trailer_url
    } = req.body;

    if (!title || !media_type || !release_date || !house_id || !language_id) {
      return res.status(400).json({ error: 'Title, media_type, release_date, house_id and language_id are required' });
    }

    // 1. Insert into Media
    const mediaResult = db.run(`
      INSERT INTO Media (house_id, language_id, title, release_date, synopsis, media_type, poster_url, backdrop_url, trailer_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      house_id,
      language_id,
      title.trim(),
      release_date,
      synopsis || '',
      media_type,
      poster_url || 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=600&auto=format&fit=crop&q=80',
      backdrop_url || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&auto=format&fit=crop&q=80',
      trailer_url || ''
    ]);

    const newMediaId = Number(mediaResult.lastInsertRowid);

    // 2. Insert into Drama or Movie subtype table
    if (media_type === 'Drama') {
      db.run(`
        INSERT INTO Drama (media_id, total_episodes, channel)
        VALUES (?, ?, ?)
      `, [newMediaId, total_episodes || 20, channel || 'Hum TV']);
    } else {
      db.run(`
        INSERT INTO Movie (media_id, duration, box_office)
        VALUES (?, ?, ?)
      `, [newMediaId, duration || 120, box_office || 0]);
    }

    // 3. Insert Genres
    if (Array.isArray(genre_ids)) {
      genre_ids.forEach(gId => {
        db.run('INSERT INTO Media_Genre (media_id, genre_id) VALUES (?, ?)', [newMediaId, gId]);
      });
    }

    res.json({ success: true, media_id: newMediaId, message: 'Added successfully!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --------------------------------------------------------------------
// 6. GET /api/filters - Channels, Genres, Production Houses, Languages
// --------------------------------------------------------------------
app.get('/api/filters', (req, res) => {
  try {
    const channels = db.query('SELECT DISTINCT channel FROM Drama WHERE channel IS NOT NULL ORDER BY channel').map(r => r.channel);
    const genres = db.query('SELECT genre_id, genre_name FROM Genre ORDER BY genre_name');
    const houses = db.query('SELECT house_id, house_name, established_year FROM ProductionHouse ORDER BY house_name');
    const languages = db.query('SELECT language_id, language_name FROM Language ORDER BY language_name');

    res.json({ channels, genres, houses, languages });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --------------------------------------------------------------------
// 7. USER AUTHENTICATION & REGISTRATION
// --------------------------------------------------------------------
app.get('/api/users', (req, res) => {
  try {
    const users = db.query('SELECT user_id, username, email, join_date FROM User ORDER BY user_id ASC');
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Register new student account
app.post('/api/users', (req, res) => {
  try {
    const { username, email } = req.body;
    if (!username || !email) {
      return res.status(400).json({ error: 'Username and email are required.' });
    }
    const cleanUser = username.trim().toLowerCase().replace(/\s+/g, '_');
    const cleanEmail = email.trim().toLowerCase();

    // Check if user already exists
    const existing = db.get('SELECT user_id, username, email FROM User WHERE LOWER(username) = ? OR LOWER(email) = ?', [cleanUser, cleanEmail]);
    if (existing) {
      return res.status(400).json({ error: 'An account with this username or email already exists. Please Sign In!' });
    }

    const result = db.run('INSERT INTO User (username, email) VALUES (?, ?)', [cleanUser, cleanEmail]);
    const user = { user_id: Number(result.lastInsertRowid), username: cleanUser, email: cleanEmail };
    res.json({ success: true, user, message: 'Student account created successfully!' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Student Sign In
app.post('/api/login', (req, res) => {
  try {
    const { identifier } = req.body;
    if (!identifier || !identifier.trim()) {
      return res.status(400).json({ error: 'Please enter your username or email.' });
    }
    const clean = identifier.trim().toLowerCase();
    const user = db.get('SELECT user_id, username, email, join_date FROM User WHERE LOWER(username) = ? OR LOWER(email) = ?', [clean, clean]);
    if (!user) {
      return res.status(404).json({ error: 'No student account found with this username/email. Please Create Account first!' });
    }
    res.json({ success: true, user, message: `Welcome back, ${user.username}!` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --------------------------------------------------------------------
// 8. POST /api/execute-sql - Instructor Live Query Console
// --------------------------------------------------------------------
app.post('/api/execute-sql', (req, res) => {
  try {
    const { query } = req.body;
    if (!query || typeof query !== 'string') {
      return res.status(400).json({ error: 'SQL query text is required' });
    }

    const trimmed = query.trim();
    // Safety check: ensure query starts with SELECT or WITH
    const firstWord = trimmed.split(/\s+/)[0].toUpperCase();
    if (firstWord !== 'SELECT' && firstWord !== 'WITH' && firstWord !== 'EXPLAIN') {
      return res.status(403).json({ error: 'Only SELECT, WITH, and EXPLAIN queries are allowed in this demonstration console.' });
    }

    const startTime = Date.now();
    const rows = db.query(trimmed);
    const durationMs = Date.now() - startTime;

    const columns = rows.length > 0 ? Object.keys(rows[0]) : [];

    res.json({
      success: true,
      columns,
      rows,
      rowCount: rows.length,
      executionTimeMs: durationMs
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// --------------------------------------------------------------------
// 9. GET /api/stats - Dashboard summary metrics
// --------------------------------------------------------------------
app.get('/api/stats', (req, res) => {
  try {
    const dramaCount = db.get('SELECT COUNT(*) AS count FROM Drama').count;
    const movieCount = db.get('SELECT COUNT(*) AS count FROM Movie').count;
    const reviewCount = db.get('SELECT COUNT(*) AS count FROM Review').count;
    const awardCount = db.get('SELECT COUNT(*) AS count FROM Award').count;
    const profCount = db.get('SELECT COUNT(*) AS count FROM Professional').count;
    const channelCount = db.get('SELECT COUNT(DISTINCT channel) AS count FROM Drama').count;

    res.json({
      dramas: dramaCount,
      movies: movieCount,
      reviews: reviewCount,
      awards: awardCount,
      professionals: profCount,
      channels: channelCount
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Fallback for SPA routing
app.use((req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`PakMDB Server running at http://localhost:${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api/media`);
  console.log(`====================================================`);
});
