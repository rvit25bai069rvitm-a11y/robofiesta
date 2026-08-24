const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const assestsDir = path.join(__dirname, 'public', 'assests');

async function processDirectory(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      await processDirectory(fullPath);
    } else {
      const ext = path.extname(entry.name).toLowerCase();
      if (['.jpg', '.jpeg', '.png'].includes(ext)) {
        try {
          const buffer = fs.readFileSync(fullPath);
          const metadata = await sharp(buffer).metadata();

          if (metadata.width > 1200 || metadata.height > 1200 || buffer.length > 500 * 1024) {
            console.log(`Compressing ${entry.name} (${(buffer.length / 1024 / 1024).toFixed(2)} MB)...`);
            const resized = await sharp(buffer)
              .resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true })
              .jpeg({ quality: 80, progressive: true })
              .toBuffer();

            fs.writeFileSync(fullPath, resized);
            console.log(`✓ Compressed ${entry.name} -> ${(resized.length / 1024).toFixed(1)} KB`);
          }
        } catch (err) {
          console.warn(`Could not process ${entry.name}:`, err.message);
        }
      }
    }
  }
}

processDirectory(assestsDir).then(() => {
  console.log('All photos compressed successfully!');
});
