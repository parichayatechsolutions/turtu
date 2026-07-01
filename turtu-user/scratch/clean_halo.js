
const Jimp = require('jimp');
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../assets/images/grocery');
const files = ['cat_dairy_v2.png', 'cat_veg_v2.png', 'cat_packaged_v2.png'];

async function processImage(file) {
  const imagePath = path.join(dir, file);
  try {
    const image = await Jimp.read(imagePath);
    const width = image.bitmap.width;
    const height = image.bitmap.height;
    
    // Any pixel that is highly transparent (< 100 alpha) OR is greyish/whitish and near the edge, make alpha 0
    // Actually, just loop all pixels. If it's light grey/white and not pure white, make it transparent.
    // The milk bottle is white, but it's pure white or slightly shaded. The shadow is usually grey.
    for (let x = 0; x < width; x++) {
      for (let y = 0; y < height; y++) {
        const idx = (y * width + x) * 4;
        const r = image.bitmap.data[idx];
        const g = image.bitmap.data[idx+1];
        const b = image.bitmap.data[idx+2];
        const a = image.bitmap.data[idx+3];
        
        if (a > 0) {
          // If the pixel is greyish shadow
          if (r > 190 && g > 190 && b > 190 && Math.abs(r-g) < 15 && Math.abs(g-b) < 15) {
             // Calculate distance from center
             const dx = x - width/2;
             const dy = y - height/2;
             const dist = Math.sqrt(dx*dx + dy*dy);
             
             // If it's outside the core center area (e.g. shadow on the edges)
             if (dist > width * 0.25) {
                image.bitmap.data[idx+3] = 0; // erase
             }
          }
        }
      }
    }
    
    // Save as v3
    const newName = file.replace('_v2', '_v3');
    await image.writeAsync(path.join(dir, newName));
    console.log('Saved', newName);
  } catch(e) {
    console.error('Error on', file, e);
  }
}

async function run() {
  for (const f of files) {
    await processImage(f);
  }
}
run();

