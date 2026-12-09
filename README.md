# Gửi riêng em — React + Tailwind + Node.js / MySQL

Trang web đọc thư riêng tư phong cách tươi tắn, dịu mắt với hiệu ứng cánh hoa rơi, đọc từng đoạn chậm rãi và mã hóa AES-GCM ngay phía trình duyệt.

## 1. Chạy giao diện React + Tailwind
```bash
npm install
npm run dev
```
*(Mật mã mặc định của bản hiện tại là `1234` để bạn mở xem thử ngay.)*

## 2. Đổi mật mã bí mật của bạn
```bash
npm run encrypt -- 123456
```
Hoặc nếu muốn đổi nội dung thư từ file `thu.txt` (mỗi đoạn cách nhau bởi `---` trên một dòng riêng):
```bash
npm run encrypt -- 123456 thu.txt
```
Nếu dùng backend Node.js + MySQL để khóa 1 thiết bị duy nhất, thêm cờ `--server-lock`:
```bash
npm run encrypt -- 123456 --server-lock
```

## 3. Chạy Backend Node.js + MySQL (Tùy chọn)
1. Tạo database bằng file `server/schema.sql`.
2. Copy `server/.env.example` thành `server/.env` và điền thông tin MySQL.
3. Cài đặt và chạy server:
```bash
cd server
npm install
npm start
```
