const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const { Pool } = require('pg');

const dbPath = path.resolve(__dirname, '../../database.sqlite');
const usePostgres = !!process.env.DATABASE_URL;

let db = null;
let pgPool = null;

if (usePostgres) {
  pgPool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
      rejectUnauthorized: false
    }
  });
  
  pgPool.query(`
    CREATE TABLE IF NOT EXISTS reviews (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      stars INTEGER CHECK(stars BETWEEN 1 AND 5),
      comment TEXT NOT NULL,
      image TEXT,
      date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `).catch(err => {
    console.error('[-] Error creating reviews table in PostgreSQL:', err.message);
  });
} else {
  db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
      console.error('[-] Error connecting to SQLite database:', err.message);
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
      if (!err) {
        db.run("ALTER TABLE reviews ADD COLUMN image TEXT", () => {});
      }
    });
  });
}

const translateQuery = (sql) => {
  let index = 1;
  return sql.replace(/\?/g, () => `$${index++}`);
};

const dbQuery = {
  all: async (sql, params = []) => {
    if (usePostgres) {
      const querySql = translateQuery(sql);
      const res = await pgPool.query(querySql, params);
      return res.rows;
    } else {
      return new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        });
      });
    }
  },
  run: async (sql, params = []) => {
    if (usePostgres) {
      let querySql = translateQuery(sql);
      if (querySql.trim().toUpperCase().startsWith('INSERT')) {
        querySql += ' RETURNING id';
      }
      const res = await pgPool.query(querySql, params);
      const lastID = res.rows[0] ? res.rows[0].id : null;
      return { id: lastID };
    } else {
      return new Promise((resolve, reject) => {
        db.run(sql, params, function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID, changes: this.changes });
        });
      });
    }
  },
  get: async (sql, params = []) => {
    if (usePostgres) {
      const querySql = translateQuery(sql);
      const res = await pgPool.query(querySql, params);
      return res.rows[0] || null;
    } else {
      return new Promise((resolve, reject) => {
        db.get(sql, params, (err, row) => {
          if (err) reject(err);
          else resolve(row);
        });
      });
    }
  }
};

module.exports = { db, dbQuery };
