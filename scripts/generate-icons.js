import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const iconsDir = resolve(__dirname, '../public/icons');

if (!existsSync(iconsDir)) {
  mkdirSync(iconsDir, { recursive: true });
}

function createPNG(size) {
  // Create a minimal valid PNG with a colored square
  // PNG signature
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR chunk
  const width = size;
  const height = size;
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData[8] = 8; // bit depth
  ihdrData[9] = 2; // color type (RGB)
  ihdrData[10] = 0; // compression
  ihdrData[11] = 0; // filter
  ihdrData[12] = 0; // interlace
  const ihdr = createChunk('IHDR', ihdrData);

  // IDAT chunk - raw image data with simple gradient
  const rawData = [];
  for (let y = 0; y < height; y++) {
    rawData.push(0); // filter byte (none)
    for (let x = 0; x < width; x++) {
      // Purple gradient background (#6366f1)
      const cx = width / 2;
      const cy = height / 2;
      const dist = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2) / (width / 2);

      if (dist < 0.7) {
        // Inner area - brand purple
        rawData.push(99, 102, 241); // #6366f1
      } else if (dist < 0.85) {
        // Border transition
        rawData.push(79, 70, 229); // #4f46e5
      } else {
        // Outer - darker
        rawData.push(49, 46, 129); // #312e81
      }
    }
  }

  const rawBuffer = Buffer.from(rawData);

  // Simple deflate - store blocks (no compression for simplicity)
  const deflated = deflateStore(rawBuffer);
  const idat = createChunk('IDAT', deflated);

  // IEND chunk
  const iend = createChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdr, idat, iend]);
}

function deflateStore(data) {
  const maxBlock = 65535;
  const blocks = [];

  // zlib header
  blocks.push(Buffer.from([0x78, 0x01]));

  let offset = 0;
  while (offset < data.length) {
    const remaining = data.length - offset;
    const blockSize = Math.min(remaining, maxBlock);
    const isLast = offset + blockSize >= data.length;

    const header = Buffer.alloc(5);
    header[0] = isLast ? 0x01 : 0x00;
    header.writeUInt16LE(blockSize, 1);
    header.writeUInt16LE(blockSize ^ 0xffff, 3);

    blocks.push(header);
    blocks.push(data.subarray(offset, offset + blockSize));
    offset += blockSize;
  }

  // Adler-32 checksum
  let a = 1, b = 0;
  for (let i = 0; i < data.length; i++) {
    a = (a + data[i]) % 65521;
    b = (b + a) % 65521;
  }
  const adler = ((b << 16) | a) >>> 0;
  const checksum = Buffer.alloc(4);
  checksum[0] = (adler >> 24) & 0xff;
  checksum[1] = (adler >> 16) & 0xff;
  checksum[2] = (adler >> 8) & 0xff;
  checksum[3] = adler & 0xff;
  blocks.push(checksum);

  return Buffer.concat(blocks);
}

function createChunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);

  const typeBuffer = Buffer.from(type, 'ascii');
  const crcData = Buffer.concat([typeBuffer, data]);

  const crcVal = crc32(crcData);
  const crc = Buffer.alloc(4);
  crc[0] = (crcVal >> 24) & 0xff;
  crc[1] = (crcVal >> 16) & 0xff;
  crc[2] = (crcVal >> 8) & 0xff;
  crc[3] = crcVal & 0xff;

  return Buffer.concat([length, typeBuffer, data, crc]);
}

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

const sizes = [16, 32, 48, 128];
for (const size of sizes) {
  const png = createPNG(size);
  writeFileSync(resolve(iconsDir, `icon${size}.png`), png);
  console.log(`Created icon${size}.png`);
}

console.log('All icons generated!');
