const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Target the sqlite database file in the project root directory
const dbPath = path.resolve(__dirname, '../../database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('[-] Error connecting to SQLite database:', err.message);
  } else {
    console.log('[+] Connected to SQLite database at:', dbPath);
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      stars INTEGER CHECK(stars BETWEEN 1 AND 5),
      comment TEXT NOT NULL,
      image TEXT,
      date DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) {
      console.error('[-] Error creating reviews table:', err.message);
    } else {
      console.log('[+] Reviews table verified or created successfully.');
      db.run("ALTER TABLE reviews ADD COLUMN image TEXT", () => {});
    }
  });
});

// Promise wrappers for database methods to allow async/await usage in controllers
const dbQuery = {
  all: (sql, params = []) => {
    return new Promise((resolve, reject) => {
      db.all(sql, params, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  },
  run: (sql, params = []) => {
    return new Promise((resolve, reject) => {
      db.run(sql, params, function(err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, changes: this.changes });
      });
    });
  },
  get: (sql, params = []) => {
    return new Promise((resolve, reject) => {
      db.get(sql, params, (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }
};

module.exports = { db, dbQuery };
