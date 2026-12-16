/** Декодирование modified UTF-8 constant pool в UTF-16 JavaScript. */
export function decodeMutf8(buf, start, length) {
  const end = start + length;
  if (end > buf.length) throw new Error('Оборванная строка constant pool');
  const chars = [];
  for (let i = start; i < end;) {
    const a = buf[i++];
    if (a > 0 && a < 128) {
      chars.push(String.fromCharCode(a));
      continue;
    }
    if ((a & 0xe0) === 0xc0) {
      if (i >= end || (buf[i] & 0xc0) !== 0x80) throw new Error('Некорректный modified UTF-8');
      const n = ((a & 31) << 6) | (buf[i++] & 63);
      if (n !== 0 && n < 128) throw new Error('Некорректный modified UTF-8');
      chars.push(String.fromCharCode(n));
    } else if ((a & 0xf0) === 0xe0) {
      if (i + 1 >= end || (buf[i] & 0xc0) !== 0x80 || (buf[i + 1] & 0xc0) !== 0x80)
        throw new Error('Некорректный modified UTF-8');
      const n = ((a & 15) << 12) | ((buf[i++] & 63) << 6) | (buf[i++] & 63);
      if (n < 2048) throw new Error('Некорректный modified UTF-8');
      chars.push(String.fromCharCode(n));
    } else throw new Error('Некорректный modified UTF-8');
  }
  return chars.join('');
}
