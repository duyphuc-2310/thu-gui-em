import mysql from 'mysql2/promise';
import { LETTER_SEGMENTS } from '../server/letterContent.js';

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

let pool;
function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME || 'gui_em',
      ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined,
      waitForConnections: true,
      connectionLimit: 5,
    });
  }
  return pool;
}

async function ensureTable(db) {
  await db.query(`
    CREATE TABLE IF NOT EXISTS passcodes (
      id INT AUTO_INCREMENT PRIMARY KEY,
      code VARCHAR(64) NOT NULL UNIQUE,
      note VARCHAR(255) DEFAULT '',
      created_at BIGINT NOT NULL,
      used_at BIGINT NULL
    )
  `);
}

export default async function handler(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;
  const method = req.method;

  if (!process.env.DB_HOST) {
    return res.status(500).json({
      message: 'Chưa cấu hình biến môi trường MySQL (DB_HOST, DB_USER, DB_PASSWORD, DB_NAME) trên Vercel.',
    });
  }

  const db = getPool();
  await ensureTable(db);

  // POST /api/unlock
  if (pathname === '/api/unlock' && method === 'POST') {
    const { code } = req.body || {};
    if (!code || typeof code !== 'string') {
      return res.status(400).json({ message: 'Vui lòng nhập mật mã.' });
    }

    const normalized = code.trim();
    const [rows] = await db.query(
      'SELECT id, used_at FROM passcodes WHERE code = ? LIMIT 1',
      [normalized]
    );
    if (!rows.length) {
      return res.status(404).json({ message: 'Hình như chưa đúng mật mã rồi, em thử lại nhé.' });
    }
    if (rows[0].used_at !== null) {
      return res.status(403).json({ message: 'Thư đã được đọc và mật mã đã vô hiệu hóa.' });
    }

    const [upd] = await db.query(
      'UPDATE passcodes SET used_at = ? WHERE id = ? AND used_at IS NULL',
      [Date.now(), rows[0].id]
    );
    if (upd.affectedRows === 0) {
      return res.status(403).json({ message: 'Thư đã được đọc và mật mã đã vô hiệu hóa.' });
    }

    return res.status(200).json({ segments: LETTER_SEGMENTS });
  }

  // POST /api/admin/login
  if (pathname === '/api/admin/login' && method === 'POST') {
    const { password } = req.body || {};
    if (password !== ADMIN_PASSWORD) {
      return res.status(401).json({ message: 'Mật khẩu quản trị không đúng.' });
    }
    return res.status(200).json({ ok: true });
  }

  // Admin auth check for /api/admin/passcodes*
  if (pathname.startsWith('/api/admin/passcodes')) {
    const provided = req.headers['x-admin-password'];
    if (!provided || provided !== ADMIN_PASSWORD) {
      return res.status(401).json({ message: 'Sai mật khẩu quản trị.' });
    }

    if (pathname === '/api/admin/passcodes' && method === 'GET') {
      const [rows] = await db.query(
        'SELECT id, code, note, created_at, used_at FROM passcodes ORDER BY created_at DESC'
      );
      return res.status(200).json({ passcodes: rows });
    }

    if (pathname === '/api/admin/passcodes' && method === 'POST') {
      const { code, note = '' } = req.body || {};
      if (!code || typeof code !== 'string' || !code.trim()) {
        return res.status(400).json({ message: 'Vui lòng nhập mật mã cần tạo.' });
      }
      try {
        const now = Date.now();
        const [ins] = await db.query(
          'INSERT INTO passcodes (code, note, created_at) VALUES (?, ?, ?)',
          [code.trim(), note.trim(), now]
        );
        return res.status(201).json({
          passcode: { id: ins.insertId, code: code.trim(), note: note.trim(), created_at: now, used_at: null },
        });
      } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(409).json({ message: 'Mật mã này đã tồn tại rồi.' });
        }
        throw err;
      }
    }

    const deleteMatch = pathname.match(/^\/api\/admin\/passcodes\/(\d+)$/);
    if (deleteMatch && method === 'DELETE') {
      await db.query('DELETE FROM passcodes WHERE id = ?', [Number(deleteMatch[1])]);
      return res.status(200).json({ ok: true });
    }
  }

  return res.status(404).json({ message: 'Not found' });
}
