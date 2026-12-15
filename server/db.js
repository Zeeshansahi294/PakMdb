const { DatabaseSync } = require('node:sqlite');
const path = require('path');
const fs = require('fs');

const dbPath = path.join(__dirname, '..', 'database', 'pakmdb.sqlite');

// Automatically initialize if the database file does not exist
if (!fs.existsSync(dbPath)) {
  console.log('Database not found, running setup...');
  require('../database/setup.js');
}

const db = new DatabaseSync(dbPath);
db.exec('PRAGMA foreign_keys = ON;');

module.exports = {
  // Return all matching rows
  query: (sql, params = []) => {
    try {
      const stmt = db.prepare(sql);
      return stmt.all(...params);
    } catch (err) {
      console.error('SQL Query Error:', err.message, '\nQuery:', sql);
      throw err;
    }
  },

  // Return a single row
  get: (sql, params = []) => {
    try {
      const stmt = db.prepare(sql);
      return stmt.get(...params);
    } catch (err) {
      console.error('SQL Get Error:', err.message, '\nQuery:', sql);
      throw err;
    }
  },

  // Execute an INSERT / UPDATE / DELETE statement
  run: (sql, params = []) => {
    try {
      const stmt = db.prepare(sql);
      const result = stmt.run(...params);
      return result;
    } catch (err) {
      console.error('SQL Run Error:', err.message, '\nQuery:', sql);
      throw err;
    }
  },

  // Execute raw multi-statement SQL script
  exec: (sql) => {
    return db.exec(sql);
  }
};
