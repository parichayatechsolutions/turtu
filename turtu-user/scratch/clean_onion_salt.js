const Jimp = require('jimp');
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../assets/images/grocery');
const files = ['tata_salt_3d.png'];

async function processImage(file) {
  const imagePath = path.join(dir, file);
  try {
    const image = await Jimp.read(imagePath);
    const width = image.bitmap.width;
    const height = image.bitmap.height;
    
    const visited = new Uint8Array(width * height);
    const queue = [];
    
    // Seed the edges
    for (let x = 0; x < width; x++) {
      queue.push(x, 0); visited[x] = 1;
      queue.push(x, height-1); visited[(height-1)*width + x] = 1;
    }
    for (let y = 0; y < height; y++) {
      queue.push(0, y); visited[y*width] = 1;
      queue.push(width-1, y); visited[y*width + width - 1] = 1;
    }
    
    let head = 0;
    while (head < queue.length) {
      const x = queue[head++];
      const y = queue[head++];
      
      const idx = (y * width + x) * 4;
      const r = image.bitmap.data[idx];
      const g = image.bitmap.data[idx+1];
      const b = image.bitmap.data[idx+2];
      const a = image.bitmap.data[idx+3];
      
      // If the pixel is white-ish or low-alpha, we clear it and flood its neighbors
      if (a < 255 || (r > 230 && g > 230 && b > 230 && Math.abs(r-g)<15 && Math.abs(g-b)<15)) {
         image.bitmap.data[idx+3] = 0; // erase completely
         
         const neighbors = [x+1,y, x-1,y, x,y+1, x,y-1];
         for (let i = 0; i < neighbors.length; i += 2) {
           const nx = neighbors[i], ny = neighbors[i+1];
           if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
             const nIdx = ny * width + nx;
             if (visited[nIdx] === 0) {
               visited[nIdx] = 1;
               queue.push(nx, ny);
             }
           }
         }
      }
    }
    
    // Also strip out any pixel that has < 150 alpha and is greyish
    for (let x = 0; x < width; x++) {
      for (let y = 0; y < height; y++) {
        const idx = (y * width + x) * 4;
        const a = image.bitmap.data[idx+3];
        if (a > 0 && a < 150) {
           const r = image.bitmap.data[idx];
           const g = image.bitmap.data[idx+1];
           const b = image.bitmap.data[idx+2];
           if (r > 150 && g > 150 && b > 150) {
              image.bitmap.data[idx+3] = 0;
           }
        }
      }
    }

    const newName = 'tata-salt-v3-clean.png';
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
