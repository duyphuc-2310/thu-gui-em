import { useCallback, useEffect, useState } from 'react';
import {
  Check,
  Copy,
  KeyRound,
  LogOut,
  Plus,
  RefreshCw,
  ShieldCheck,
  Shuffle,
  Trash2,
} from 'lucide-react';

export default function AdminPage() {
  const [adminPassword, setAdminPassword] = useState(
    () => sessionStorage.getItem('gui_em_admin_pw') || ''
  );
  const [isAuthed, setIsAuthed] = useState(false);
  const [loginInput, setLoginInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const [passcodes, setPasscodes] = useState([]);
  const [newCode, setNewCode] = useState('');
  const [newNote, setNewNote] = useState('');
  const [formError, setFormError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const fetchPasscodes = useCallback(async (pw) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/admin/passcodes', {
        headers: { 'x-admin-password': pw },
      });
      if (res.status === 401) {
        setIsAuthed(false);
        sessionStorage.removeItem('gui_em_admin_pw');
        return;
      }
      const data = await res.json();
      setPasscodes(data.passcodes || []);
      setIsAuthed(true);
    } catch {
      setFormError('Không kết nối được với backend (port 3001).');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (adminPassword) {
      fetchPasscodes(adminPassword);
    }
  }, [adminPassword, fetchPasscodes]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: loginInput }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setLoginError(data.message || 'Sai mật khẩu quản trị.');
        return;
      }
      sessionStorage.setItem('gui_em_admin_pw', loginInput);
      setAdminPassword(loginInput);
      setIsAuthed(true);
    } catch {
      setLoginError('Không kết nối được server.');
    }
  };

  const handleGenerateRandom = () => {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setNewCode(code);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!newCode.trim()) return;

    try {
      const res = await fetch('/api/admin/passcodes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': adminPassword,
        },
        body: JSON.stringify({ code: newCode.trim(), note: newNote.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFormError(data.message || 'Không thể tạo mật mã.');
        return;
      }
      setNewCode('');
      setNewNote('');
      fetchPasscodes(adminPassword);
    } catch {
      setFormError('Lỗi kết nối server.');
    }
  };

  const handleDelete = async (id) => {
    await fetch(`/api/admin/passcodes/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-password': adminPassword },
    });
    fetchPasscodes(adminPassword);
  };

  const handleCopy = async (id, code) => {
    await navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('gui_em_admin_pw');
    setAdminPassword('');
    setIsAuthed(false);
    setPasscodes([]);
  };

  const unusedCount = passcodes.filter((p) => p.used_at === null).length;

  if (!isAuthed) {
    return (
      <div className="font-sans-ui flex min-h-dvh items-center justify-center bg-[#FFF9F5] px-4 select-text">
        <div className="w-full max-w-sm rounded-3xl border border-rose-100 bg-white p-8 shadow-xl shadow-rose-100/50">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-400">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="mb-1 text-center text-xl font-semibold text-[#3B2F2F]">
            Quản lý mật mã
          </h1>
          <p className="mb-6 text-center text-xs text-[#7D6B6B]">
            Đăng nhập để tạo và cấp mật mã đọc thư 1 lần
          </p>

          <form onSubmit={handleLogin} className="space-y-3">
            <input
              type="password"
              value={loginInput}
              onChange={(e) => setLoginInput(e.target.value)}
              placeholder="Mật khẩu admin (mặc định: admin123)"
              className="w-full rounded-xl border border-rose-200 px-4 py-3 text-sm outline-none focus:border-rose-400"
              required
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-rose-400 py-3 text-sm font-medium text-white transition hover:bg-rose-500"
            >
              Đăng nhập
            </button>
          </form>

          {loginError && (
            <p className="mt-3 text-center text-xs text-rose-500">{loginError}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="font-sans-ui min-h-dvh bg-[#FFF9F5] px-4 py-8 text-[#3B2F2F] select-text">
      <div className="mx-auto max-w-2xl space-y-6">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-100 bg-white px-6 py-4 shadow-sm">
          <div>
            <h1 className="text-lg font-semibold">Quản lý mật mã đọc 1 lần</h1>
            <p className="text-xs text-[#7D6B6B]">
              Còn <strong>{unusedCount}</strong> mã chưa dùng / Tổng{' '}
              {passcodes.length} mã
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              className="rounded-xl border border-rose-200 px-3.5 py-2 text-xs font-medium text-[#7D6B6B] hover:bg-rose-50"
            >
              Mở trang thư
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 px-3.5 py-2 text-xs font-medium text-rose-500 hover:bg-rose-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Đăng xuất</span>
            </button>
          </div>
        </header>

        {/* Create new passcode */}
        <section className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm">
          <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold">
            <KeyRound className="h-4 w-4 text-rose-400" />
            <span>Cấp mật mã mới</span>
          </h2>

          <form onSubmit={handleCreate} className="grid gap-3 sm:grid-cols-12">
            <div className="flex gap-2 sm:col-span-5">
              <input
                type="text"
                value={newCode}
                onChange={(e) => setNewCode(e.target.value)}
                placeholder="Nhập mã (vd: 1234)"
                className="w-full rounded-xl border border-rose-200 px-3.5 py-2.5 text-sm outline-none focus:border-rose-400"
                required
              />
              <button
                type="button"
                onClick={handleGenerateRandom}
                title="Tạo mã ngẫu nhiên 6 số"
                className="shrink-0 rounded-xl border border-rose-200 px-3 text-[#7D6B6B] hover:bg-rose-50"
              >
                <Shuffle className="h-4 w-4" />
              </button>
            </div>

            <input
              type="text"
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Ghi chú (vd: Gửi lần 1)"
              className="rounded-xl border border-rose-200 px-3.5 py-2.5 text-sm outline-none focus:border-rose-400 sm:col-span-4"
            />

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-rose-400 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-rose-500 sm:col-span-3"
            >
              <Plus className="h-4 w-4" />
              <span>Tạo mã</span>
            </button>
          </form>

          {formError && (
            <p className="mt-3 text-xs text-rose-500">{formError}</p>
          )}
        </section>

        {/* Passcodes list */}
        <section className="rounded-2xl border border-rose-100 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold">Danh sách mật mã</h2>
            <button
              type="button"
              onClick={() => fetchPasscodes(adminPassword)}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 text-xs text-[#7D6B6B] hover:text-[#3B2F2F]"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`}
              />
              <span>Làm mới</span>
            </button>
          </div>

          {passcodes.length === 0 ? (
            <p className="py-8 text-center text-xs text-[#9C8989]">
              Chưa có mật mã nào. Hãy tạo một mã ở trên nhé.
            </p>
          ) : (
            <div className="divide-y divide-rose-50">
              {passcodes.map((item) => {
                const isUsed = item.used_at !== null;
                return (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-base font-semibold tracking-wider text-[#3B2F2F]">
                          {item.code}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                            isUsed
                              ? 'bg-stone-100 text-stone-500'
                              : 'bg-emerald-50 text-emerald-600'
                          }`}
                        >
                          {isUsed ? 'Đã dùng' : 'Chưa dùng'}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#8C7A7A]">
                        {item.note || 'Không có ghi chú'}
                        {isUsed &&
                          ` • Đã mở lúc ${new Date(item.used_at).toLocaleString(
                            'vi-VN'
                          )}`}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      {!isUsed && (
                        <button
                          type="button"
                          onClick={() => handleCopy(item.id, item.code)}
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1.5 text-xs text-[#7D6B6B] hover:bg-rose-50"
                        >
                          {copiedId === item.id ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-500" />
                              <span>Đã chép</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Chép</span>
                            </>
                          )}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="rounded-lg p-1.5 text-rose-400 hover:bg-rose-50 hover:text-rose-600"
                        title="Xóa mã"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
