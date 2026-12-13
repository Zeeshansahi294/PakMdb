const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const dbPath = path.join(__dirname, 'pakmdb.sqlite');
const bulkJsonPath = path.join(__dirname, 'bulk_media.json');

console.log('====================================================');
console.log('PakMDB Bulk Media Importer');
console.log('Database:', dbPath);
console.log('Source File:', bulkJsonPath);
console.log('====================================================\n');

// Ensure tables exist
if (!fs.existsSync(dbPath)) {
  console.log('Database file not found, creating base tables...');
  require('./setup.js');
}

const db = new DatabaseSync(dbPath);
db.exec('PRAGMA foreign_keys = ON;');

// Read bulk JSON file
if (!fs.existsSync(bulkJsonPath)) {
  console.error('Error: bulk_media.json file does not exist at:', bulkJsonPath);
  process.exit(1);
}

const rawData = fs.readFileSync(bulkJsonPath, 'utf-8');
const mediaList = JSON.parse(rawData);

console.log(`Loaded ${mediaList.length} media records from JSON. Beginning database import...\n`);

// Helper maps to minimize database lookups
const languageCache = new Map();
const houseCache = new Map();
const genreCache = new Map();
const profCache = new Map();
const userCache = new Map();

// Helper: Get or Insert Language
function getOrInsertLanguage(langName = 'Urdu') {
  const name = langName.trim();
  if (languageCache.has(name)) return languageCache.get(name);

  let row = db.prepare('SELECT language_id FROM Language WHERE language_name = ?').get(name);
  if (!row) {
    db.prepare('INSERT INTO Language (language_name) VALUES (?)').run(name);
    row = db.prepare('SELECT language_id FROM Language WHERE language_name = ?').get(name);
  }
  languageCache.set(name, row.language_id);
  return row.language_id;
}

// Helper: Get or Insert Production House
function getOrInsertHouse(houseName = 'Independent') {
  const name = houseName.trim();
  if (houseCache.has(name)) return houseCache.get(name);

  let row = db.prepare('SELECT house_id FROM ProductionHouse WHERE house_name = ?').get(name);
  if (!row) {
    db.prepare('INSERT INTO ProductionHouse (house_name, established_year) VALUES (?, ?)').run(name, 2010);
    row = db.prepare('SELECT house_id FROM ProductionHouse WHERE house_name = ?').get(name);
  }
  houseCache.set(name, row.house_id);
  return row.house_id;
}

// Helper: Get or Insert Genre
function getOrInsertGenre(genreName) {
  const name = genreName.trim();
  if (genreCache.has(name)) return genreCache.get(name);

  let row = db.prepare('SELECT genre_id FROM Genre WHERE genre_name = ?').get(name);
  if (!row) {
    db.prepare('INSERT INTO Genre (genre_name) VALUES (?)').run(name);
    row = db.prepare('SELECT genre_id FROM Genre WHERE genre_name = ?').get(name);
  }
  genreCache.set(name, row.genre_id);
  return row.genre_id;
}

// Helper: Get or Insert Professional
function getOrInsertProfessional(firstName, lastName) {
  const key = `${firstName.trim()}_${lastName.trim()}`.toLowerCase();
  if (profCache.has(key)) return profCache.get(key);

  let row = db.prepare('SELECT prof_id FROM Professional WHERE first_name = ? AND last_name = ?').get(firstName.trim(), lastName.trim());
  if (!row) {
    db.prepare('INSERT INTO Professional (first_name, last_name) VALUES (?, ?)').run(firstName.trim(), lastName.trim());
    row = db.prepare('SELECT prof_id FROM Professional WHERE first_name = ? AND last_name = ?').get(firstName.trim(), lastName.trim());
  }
  profCache.set(key, row.prof_id);
  return row.prof_id;
}

// Helper: Get or Insert User
function getOrInsertUser(username = 'anonymous_student') {
  const cleanUser = username.trim().toLowerCase().replace(/\s+/g, '_');
  if (userCache.has(cleanUser)) return userCache.get(cleanUser);

  let row = db.prepare('SELECT user_id FROM User WHERE username = ?').get(cleanUser);
  if (!row) {
    const email = `${cleanUser}@student.edu.pk`;
    db.prepare('INSERT INTO User (username, email) VALUES (?, ?)').run(cleanUser, email);
    row = db.prepare('SELECT user_id FROM User WHERE username = ?').get(cleanUser);
  }
  userCache.set(cleanUser, row.user_id);
  return row.user_id;
}

// Main Import Loop
let importedMedia = 0;
let updatedMedia = 0;
let linkedGenres = 0;
let linkedRoles = 0;
let linkedAwards = 0;
let linkedReviews = 0;

for (const item of mediaList) {
  const langId = getOrInsertLanguage(item.language_name || 'Urdu');
  const houseId = getOrInsertHouse(item.house_name || 'Independent Productions');

  // Check if Media already exists
  let mediaRow = db.prepare('SELECT media_id, poster_url FROM Media WHERE title = ?').get(item.title);
  let mediaId;

  if (!mediaRow) {
    const defaultPoster = item.poster_url || '/posters/default.jpg';
    const defaultBackdrop = item.backdrop_url || defaultPoster;

    const result = db.prepare(`
      INSERT INTO Media (house_id, language_id, title, release_date, synopsis, media_type, poster_url, backdrop_url, trailer_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      houseId,
      langId,
      item.title.trim(),
      item.release_date || '2020-01-01',
      item.synopsis || '',
      item.media_type,
      defaultPoster,
      defaultBackdrop,
      item.trailer_url || ''
    );

    mediaId = Number(result.lastInsertRowid);
    importedMedia++;
  } else {
    mediaId = mediaRow.media_id;
    updatedMedia++;
  }

  // Insert Drama or Movie Subtype
  if (item.media_type === 'Drama') {
    db.prepare(`
      INSERT INTO Drama (media_id, total_episodes, channel)
      VALUES (?, ?, ?)
      ON CONFLICT(media_id) DO UPDATE SET
        total_episodes = excluded.total_episodes,
        channel = excluded.channel
    `).run(mediaId, item.total_episodes || 25, item.channel || 'Hum TV');
  } else if (item.media_type === 'Movie') {
    db.prepare(`
      INSERT INTO Movie (media_id, duration, box_office)
      VALUES (?, ?, ?)
      ON CONFLICT(media_id) DO UPDATE SET
        duration = excluded.duration,
        box_office = excluded.box_office
    `).run(mediaId, item.duration || 130, item.box_office_pkr || 0);
  }

  // Link Genres
  if (Array.isArray(item.genres)) {
    for (const gName of item.genres) {
      const gId = getOrInsertGenre(gName);
      try {
        db.prepare('INSERT OR IGNORE INTO Media_Genre (media_id, genre_id) VALUES (?, ?)').run(mediaId, gId);
        linkedGenres++;
      } catch (e) {
        // Ignored
      }
    }
  }

  // Link Cast and Crew Roles
  if (Array.isArray(item.cast)) {
    for (const person of item.cast) {
      if (!person.first_name || !person.last_name) continue;
      const profId = getOrInsertProfessional(person.first_name, person.last_name);
      const roleType = person.role_type || 'Actor';
      const charName = person.character_name || null;

      try {
        db.prepare(`
          INSERT INTO Role (media_id, prof_id, role_type, character_name)
          VALUES (?, ?, ?, ?)
          ON CONFLICT(media_id, prof_id, role_type) DO UPDATE SET
            character_name = excluded.character_name
        `).run(mediaId, profId, roleType, charName);
        linkedRoles++;
      } catch (e) {
        // Ignored
      }
    }
  }

  // Link Awards
  if (Array.isArray(item.awards)) {
    for (const aw of item.awards) {
      if (!aw.award_name || !aw.category) continue;
      const existingAward = db.prepare(`
        SELECT award_id FROM Award 
        WHERE media_id = ? AND award_name = ? AND category = ? AND year = ?
      `).get(mediaId, aw.award_name, aw.category, aw.year || 2022);

      if (!existingAward) {
        db.prepare(`
          INSERT INTO Award (media_id, award_name, category, year)
          VALUES (?, ?, ?, ?)
        `).run(mediaId, aw.award_name, aw.category, aw.year || 2022);
        linkedAwards++;
      }
    }
  }

  // Link Reviews
  if (Array.isArray(item.reviews)) {
    for (const rev of item.reviews) {
      if (!rev.comment) continue;
      const uId = getOrInsertUser(rev.username || 'student_reviewer');
      const score = Math.max(1, Math.min(10, parseInt(rev.rating_score, 10) || 9));

      try {
        db.prepare(`
          INSERT INTO Review (user_id, media_id, rating_score, review_text, review_date)
          VALUES (?, ?, ?, ?, datetime('now'))
          ON CONFLICT(user_id, media_id) DO UPDATE SET
            rating_score = excluded.rating_score,
            review_text = excluded.review_text
        `).run(uId, mediaId, score, rev.comment.trim());
        linkedReviews++;
      } catch (e) {
        // Ignored
      }
    }
  }
}

console.log('----------------------------------------------------');
console.log('✅ Bulk Import Completed Successfully!');
console.log(`- New Media Titles Inserted: ${importedMedia}`);
console.log(`- Existing Titles Updated:   ${updatedMedia}`);
console.log(`- Total Titles in Database:  ${importedMedia + updatedMedia}`);
console.log(`- Genres Mapped:             ${linkedGenres}`);
console.log(`- Cast Roles Linked:         ${linkedRoles}`);
console.log(`- Awards Recorded:           ${linkedAwards}`);
console.log(`- Student Reviews Logged:    ${linkedReviews}`);
console.log('====================================================\n');
