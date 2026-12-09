import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import {
  initDatabase,
  consumePasscode,
  listPasscodes,
  createPasscode,
  deletePasscode,
} from './db.js';
import { LETTER_SEGMENTS } from './letterContent.js';

const app = express();
app.use(cors());
app.use(express.json());

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

function requireAdmin(req, res, next) {
  const provided = req.headers['x-admin-password'];
  if (!provided || provided !== ADMIN_PASSWORD) {
    return res.status(401).json({ message: 'Sai mật khẩu quản trị.' });
  }
  next();
}

// Reader unlocks with a one-time passcode
app.post('/api/unlock', async (req, res) => {
  const { code } = req.body || {};
  if (!code || typeof code !== 'string') {
    return res.status(400).json({ message: 'Vui lòng nhập mật mã.' });
  }

  try {
    const result = await consumePasscode(code);
    if (result.status === 'not_found') {
      return res
        .status(404)
        .json({ message: 'Hình như chưa đúng mật mã rồi, em thử lại nhé.' });
    }
    if (result.status === 'already_used') {
      return res.status(403).json({
        message: 'Thư đã được đọc và mật mã đã vô hiệu hóa.',
      });
    }

    return res.json({ segments: LETTER_SEGMENTS });
  } catch (err) {
    console.error('Unlock error:', err);
    return res.status(500).json({ message: 'Không thể kiểm tra mật mã lúc này.' });
  }
});

// Admin endpoints
app.post('/api/admin/login', (req, res) => {
  const { password } = req.body || {};
  if (password !== ADMIN_PASSWORD) {
    return res.status(401).json({ message: 'Mật khẩu quản trị không đúng.' });
  }
  return res.json({ ok: true });
});

app.get('/api/admin/passcodes', requireAdmin, async (_req, res) => {
  try {
    const items = await listPasscodes();
    return res.json({ passcodes: items });
  } catch (err) {
    console.error('List passcodes error:', err);
    return res.status(500).json({ message: 'Lỗi tải danh sách mật mã.' });
  }
});

app.post('/api/admin/passcodes', requireAdmin, async (req, res) => {
  const { code, note } = req.body || {};
  if (!code || typeof code !== 'string' || !code.trim()) {
    return res.status(400).json({ message: 'Vui lòng nhập mật mã cần tạo.' });
  }

  try {
    const created = await createPasscode(code, note || '');
    return res.status(201).json({ passcode: created });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Mật mã này đã tồn tại rồi.' });
    }
    console.error('Create passcode error:', err);
    return res.status(500).json({ message: 'Không thể tạo mật mã.' });
  }
});

app.delete('/api/admin/passcodes/:id', requireAdmin, async (req, res) => {
  try {
    await deletePasscode(req.params.id);
    return res.json({ ok: true });
  } catch (err) {
    console.error('Delete passcode error:', err);
    return res.status(500).json({ message: 'Không thể xóa mật mã.' });
  }
});

const port = Number(process.env.PORT || 3001);
initDatabase().then(() => {
  app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
  });
});
