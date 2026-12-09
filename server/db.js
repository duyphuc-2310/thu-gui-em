import fs from 'node:fs';
import path from 'node:path';
import mysql from 'mysql2/promise';

const LOCAL_STORE_PATH = path.resolve('local-store.json');

let pool = null;
let useLocalFallback = false;

function readLocalStore() {
  if (!fs.existsSync(LOCAL_STORE_PATH)) {
    const initial = {
      nextId: 2,
      passcodes: [
        {
          id: 1,
          code: '1234',
          note: 'Mật mã mẫu (1 lần)',
          created_at: Date.now(),
          used_at: null,
        },
      ],
    };
    fs.writeFileSync(LOCAL_STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  return JSON.parse(fs.readFileSync(LOCAL_STORE_PATH, 'utf8'));
}

function writeLocalStore(data) {
  fs.writeFileSync(LOCAL_STORE_PATH, JSON.stringify(data, null, 2), 'utf8');
}

export async function initDatabase() {
  try {
    pool = mysql.createPool({
      host: process.env.DB_HOST || '127.0.0.1',
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'gui_em',
      waitForConnections: true,
      connectionLimit: 5,
      connectTimeout: 3000,
    });

    await pool.query(`
      CREATE TABLE IF NOT EXISTS passcodes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        code VARCHAR(64) NOT NULL UNIQUE,
        note VARCHAR(255) DEFAULT '',
        created_at BIGINT NOT NULL,
        used_at BIGINT NULL
      )
    `);

    const [rows] = await pool.query('SELECT COUNT(*) AS cnt FROM passcodes');
    if (rows[0].cnt === 0) {
      await pool.query(
        'INSERT INTO passcodes (code, note, created_at) VALUES (?, ?, ?)',
        ['1234', 'Mật mã mẫu (1 lần)', Date.now()]
      );
    }

    console.log('Connected to MySQL database.');
    useLocalFallback = false;
  } catch (err) {
    console.warn(
      `MySQL not available (${err.message}). Using local JSON store (server/local-store.json) so you can test immediately.`
    );
    pool = null;
    useLocalFallback = true;
    readLocalStore();
  }
}

export async function consumePasscode(code) {
  const normalized = code.trim();
  const now = Date.now();

  if (useLocalFallback) {
    const store = readLocalStore();
    const item = store.passcodes.find((p) => p.code === normalized);
    if (!item) return { status: 'not_found' };
    if (item.used_at !== null) return { status: 'already_used' };

    item.used_at = now;
    writeLocalStore(store);
    return { status: 'ok' };
  }

  const [rows] = await pool.query(
    'SELECT id, used_at FROM passcodes WHERE code = ? LIMIT 1',
    [normalized]
  );
  if (!rows.length) return { status: 'not_found' };
  if (rows[0].used_at !== null) return { status: 'already_used' };

  const [updateRes] = await pool.query(
    'UPDATE passcodes SET used_at = ? WHERE id = ? AND used_at IS NULL',
    [now, rows[0].id]
  );
  if (updateRes.affectedRows === 0) return { status: 'already_used' };

  return { status: 'ok' };
}

export async function listPasscodes() {
  if (useLocalFallback) {
    const store = readLocalStore();
    return [...store.passcodes].sort((a, b) => b.created_at - a.created_at);
  }
  const [rows] = await pool.query(
    'SELECT id, code, note, created_at, used_at FROM passcodes ORDER BY created_at DESC'
  );
  return rows;
}

export async function createPasscode(code, note = '') {
  const normalized = code.trim();
  const now = Date.now();

  if (useLocalFallback) {
    const store = readLocalStore();
    if (store.passcodes.some((p) => p.code === normalized)) {
      const err = new Error('DUPLICATE_CODE');
      err.code = 'ER_DUP_ENTRY';
      throw err;
    }
    const record = {
      id: store.nextId++,
      code: normalized,
      note: note.trim(),
      created_at: now,
      used_at: null,
    };
    store.passcodes.push(record);
    writeLocalStore(store);
    return record;
  }

  const [res] = await pool.query(
    'INSERT INTO passcodes (code, note, created_at) VALUES (?, ?, ?)',
    [normalized, note.trim(), now]
  );
  return {
    id: res.insertId,
    code: normalized,
    note: note.trim(),
    created_at: now,
    used_at: null,
  };
}

export async function deletePasscode(id) {
  if (useLocalFallback) {
    const store = readLocalStore();
    store.passcodes = store.passcodes.filter((p) => p.id !== Number(id));
    writeLocalStore(store);
    return;
  }
  await pool.query('DELETE FROM passcodes WHERE id = ?', [Number(id)]);
}
