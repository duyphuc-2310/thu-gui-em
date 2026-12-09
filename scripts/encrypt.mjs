import fs from 'node:fs';
import path from 'node:path';
import { webcrypto } from 'node:crypto';

const DEFAULT_SEGMENTS = [
  'Hy vọng em có thể đọc hết và thật kỹ từng dòng anh nhé.',
  'Anh xin lỗi vì đã không đủ can đảm để gọi trực tiếp cho em, anh sợ mình sẽ không đủ bình tĩnh để nói ra mọi thứ một cách trọn vẹn. Anh gửi em những dòng này, tất cả đều là những lời chân thành nhất của anh.',
  'Trước khi anh nói, mong em hãy nghĩ tất cả chuyện này đều là lỗi của anh. Anh thật sự xin lỗi.',
  'Anh nghĩ anh nên nói ra những gì anh đã suy nghĩ trong những ngày vừa qua. Điều này không phải mới xuất hiện hôm nay, mà đã từ nhiều ngày trước rồi.',
  'Anh biết em vừa mới đi làm về sẽ không nên nghe những lời như thế này, nhưng anh nghĩ trước sau gì mình cũng cần nói ra, vì để càng lâu sẽ càng day dứt hơn.',
  'Thật sự thì anh đã để ý và thích em từ hồi cấp 3 rồi, nhưng lúc đó anh chọn vào Sài Gòn nên đã không chủ động liên lạc với em.',
  'Cho đến bây giờ, khi vô tình biết được thông tin của em và thấy em cũng tương tác lại, anh thật sự rất vui.',
  'Thiệt sự ban đầu mục đích anh nhắn cho em chỉ là để hỏi thăm và biết em dạo này như thế nào. Anh không nghĩ những ngày sau đó mình lại đi xa đến như vậy.',
  'Có những lúc em nói ra cảm xúc của em, thật sự anh không nghĩ mọi chuyện đã đến bước này rồi.',
  'Đôi khi em hỏi anh về những cảm xúc mà anh đang nghĩ, anh vẫn còn rất lưỡng lự và do dự. Nhưng vì cảm nhận được em thật lòng với anh, nên anh đã không nỡ nói ra ngay lúc đó. Anh thật sự xin lỗi vì điều đó.',
  'Anh nghĩ nói ra bây giờ hai đứa sẽ rất buồn vì đang bình yên như vậy, nhưng nếu để càng lâu, khi tình cảm đã nhiều hơn sẽ càng khó nói.',
  'Hiện tại hay kể cả những ngày vừa qua, anh cũng rất thích em. Nhưng hiện tại, anh chưa thể quen ai được.',
  'Hiện tại anh vẫn chưa thật sự ổn định và đang tự đặt mình vào rất nhiều việc cùng lúc. Anh xin lỗi vì đã thật ích kỷ khi chọn tự giải quyết hết những chuyện này một mình, thay vì đi cùng em để tháo gỡ.',
  'Chỉ là anh không muốn những vấn đề của anh làm ảnh hưởng đến em, nhất là khi vốn dĩ cuộc sống của em bây giờ cũng vẫn chưa thật sự ổn định.',
  'Em cũng thấy một ngày anh dường như chỉ mong có thời gian để ngủ. Như vậy sẽ có nhiều lúc anh vô tình bỏ quên em, làm em buồn — anh không muốn điều đó xảy ra.',
  'Em cũng biết làm sao có thể yêu nhau mà không gặp được nhau, đúng không? Thật sự anh chưa nghĩ mình có thể trở về để ở gần em, và cũng không chắc nếu quen nhau anh có thể về quê thăm em thường xuyên.',
  'Anh nghĩ hiện tại chúng ta chỉ nên làm bạn. Khi anh về, mình vẫn có thể gặp nhau bình thường nếu em muốn. Nếu được, mình vẫn có thể giữ liên lạc với nhau trên mạng xã hội nhé.',
  'Anh thật lòng chúc em có một cuộc sống thật tốt, mọi chuyện đều thuận lợi và nhớ giữ gìn sức khỏe thật tốt nhé. Nếu có thể, anh cũng mong em sẽ gặp được một người ở gần em, có thể thật sự đồng hành và đi cùng em ngay ở thời điểm hiện tại.',
  'Chỉ là nếu tương lai có cơ hội ở gần nhau hơn mà cả hai vẫn còn độc thân, anh sẽ chủ động tìm em mà không còn do dự điều gì nữa.\n\nCảm ơn em vì tất cả, và anh xin lỗi vì hiện tại chưa thể đi cùng em được.',
];

async function encryptText(plaintext, passcode) {
  const salt = webcrypto.getRandomValues(new Uint8Array(16));
  const iv = webcrypto.getRandomValues(new Uint8Array(12));
  const enc = new TextEncoder();

  const keyMaterial = await webcrypto.subtle.importKey(
    'raw',
    enc.encode(passcode.trim()),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );

  const aesKey = await webcrypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt']
  );

  const cipherBuffer = await webcrypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    aesKey,
    enc.encode(plaintext)
  );

  const cipherBytes = new Uint8Array(cipherBuffer);
  const packed = new Uint8Array(salt.length + iv.length + cipherBytes.length);
  packed.set(salt, 0);
  packed.set(iv, salt.length);
  packed.set(cipherBytes, salt.length + iv.length);

  return Buffer.from(packed).toString('base64');
}

async function main() {
  const passcode = process.argv[2] || '1234';
  const letterFile = process.argv[3];
  const useServerLock = process.argv.includes('--server-lock');

  const letterText = letterFile
    ? fs.readFileSync(path.resolve(letterFile), 'utf8')
    : DEFAULT_SEGMENTS.join('\n---\n');

  const encryptedPayload = await encryptText(letterText, passcode);

  const config = {
    hint: 'Gửi riêng em — nhập mật mã nhỏ để mở thư',
    readDurationMinutes: 20,
    useServerLock,
    encryptedPayload,
  };

  const outPath = path.resolve('src/data/letterConfig.js');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(
    outPath,
    `export const LETTER_CONFIG = ${JSON.stringify(config, null, 2)};\n`,
    'utf8'
  );

  console.log(`Encrypted letter written to ${outPath}`);
}

main();
