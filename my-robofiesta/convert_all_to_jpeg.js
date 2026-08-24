const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const convert = require('heic-convert');

const assestsDir = path.join(__dirname, 'public', 'assests');

function extractJpegsFromCr2(filePath) {
  const buf = fs.readFileSync(filePath);
  let start = -1;
  const jpegs = [];
  for (let i = 0; i < buf.length - 1; i++) {
    if (buf[i] === 0xFF && buf[i+1] === 0xD8 && buf[i+2] === 0xFF) {
      if (start === -1) {
        start = i;
      }
    } else if (start !== -1 && buf[i] === 0xFF && buf[i+1] === 0xD9) {
      const len = (i + 2) - start;
      if (len > 50000) {
        jpegs.push({ start, end: i + 2, len });
      }
      start = -1;
    }
  }
  if (jpegs.length > 0) {
    const best = jpegs.sort((a, b) => b.len - a.len)[0];
    return buf.slice(best.start, best.end);
  }
  return null;
}

async function convertAll() {
  const files = fs.readdirSync(assestsDir);

  for (const file of files) {
    const fullPath = path.join(assestsDir, file);
    const ext = path.extname(file).toLowerCase();
    const baseName = path.basename(file, path.extname(file));

    // 1. Convert HEIC
    if (ext === '.heic') {
      console.log(`Converting HEIC: ${file}...`);
      try {
        const inputBuffer = fs.readFileSync(fullPath);
        const outputBuffer = await convert({
          buffer: inputBuffer,
          format: 'JPEG',
          quality: 0.85
        });

        const targetJpg = path.join(assestsDir, `${baseName}.jpg`);
        const compressed = await sharp(outputBuffer)
          .resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true })
          .jpeg({ quality: 80, progressive: true })
          .toBuffer();

        fs.writeFileSync(targetJpg, compressed);
        console.log(`✓ Converted & compressed ${file} -> ${baseName}.jpg (${(compressed.length / 1024).toFixed(1)} KB)`);
      } catch (e) {
        console.warn(`HEIC error on ${file}:`, e.message);
      }
    }

    // 2. Convert CR2
    if (ext === '.cr2') {
      console.log(`Converting CR2: ${file}...`);
      try {
        const extracted = extractJpegsFromCr2(fullPath);
        if (extracted) {
          const targetJpg = path.join(assestsDir, `${baseName}.jpg`);
          const compressed = await sharp(extracted)
            .resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true })
            .jpeg({ quality: 80, progressive: true })
            .toBuffer();

          fs.writeFileSync(targetJpg, compressed);
          console.log(`✓ Converted & compressed ${file} -> ${baseName}.jpg (${(compressed.length / 1024).toFixed(1)} KB)`);
        }
      } catch (e) {
        console.warn(`CR2 error on ${file}:`, e.message);
      }
    }
  }

  console.log('All format conversions completed!');
}

convertAll();
