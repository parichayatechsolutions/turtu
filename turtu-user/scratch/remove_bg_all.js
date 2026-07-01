
const Jimp = require('jimp');
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../assets/images/grocery');

async function processImage(file) {
  if (file.includes('_v2')) return; // Skip already v2
  
  const imagePath = path.join(dir, file);
  try {
    const image = await Jimp.read(imagePath);
    const width = image.bitmap.width;
    const height = image.bitmap.height;
    
    // Flood fill background
    const visited = new Uint8Array(width * height);
    const queue = [];
    
    // Detect background color by sampling edges
    let rSum = 0, gSum = 0, bSum = 0, count = 0;
    for (let x = 0; x < width; x++) {
      for (let y = 0; y < height; y++) {
        if (x < 2 || x > width - 3 || y < 2 || y > height - 3) {
          const idx = (y * width + x) * 4;
          rSum += image.bitmap.data[idx];
          gSum += image.bitmap.data[idx+1];
          bSum += image.bitmap.data[idx+2];
          count++;
        }
      }
    }
    const bgR = rSum / count;
    const bgG = gSum / count;
    const bgB = bSum / count;
    
    console.log(file, 'Bg Color:', Math.round(bgR), Math.round(bgG), Math.round(bgB));
    
    // Only remove if it's light and grey-ish
    if (bgR > 180 && bgG > 180 && bgB > 180 && Math.abs(bgR-bgG) < 20 && Math.abs(bgG-bgB) < 20) {
      // Seed corners
      const corners = [{x:0,y:0}, {x:width-1,y:0}, {x:0,y:height-1}, {x:width-1,y:height-1}];
      for (const c of corners) {
        queue.push(c.x, c.y);
        visited[c.y * width + c.x] = 1;
      }
      
      let head = 0;
      while (head < queue.length) {
        const x = queue[head++];
        const y = queue[head++];
        
        const idx = (y * width + x) * 4;
        image.bitmap.data[idx + 3] = 0;
        
        const neighbors = [x+1,y, x-1,y, x,y+1, x,y-1];
        for (let i = 0; i < neighbors.length; i += 2) {
          const nx = neighbors[i], ny = neighbors[i+1];
          if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
            const nVisitedIdx = ny * width + nx;
            if (visited[nVisitedIdx] === 0) {
              const pIdx = nVisitedIdx * 4;
              const r = image.bitmap.data[pIdx];
              const g = image.bitmap.data[pIdx+1];
              const b = image.bitmap.data[pIdx+2];
              
              if (Math.abs(r - bgR) < 30 && Math.abs(g - bgG) < 30 && Math.abs(b - bgB) < 30) {
                visited[nVisitedIdx] = 1;
                queue.push(nx, ny);
              }
            }
          }
        }
      }
    } else {
        // Just make all pixels > 210 transparent as a fallback?
        // No, let's just make all light pixels transparent directly if it's mostly white bg.
        for (let x = 0; x < width; x++) {
          for (let y = 0; y < height; y++) {
            const idx = (y * width + x) * 4;
            const r = image.bitmap.data[idx];
            const g = image.bitmap.data[idx+1];
            const b = image.bitmap.data[idx+2];
            if (r > 210 && g > 210 && b > 210 && Math.abs(r-g)<20 && Math.abs(g-b)<20) {
               image.bitmap.data[idx+3] = 0;
            }
          }
        }
    }
    
    const newName = file.replace('.jpg', '.png').replace('.png', '_v2.png');
    await image.writeAsync(path.join(dir, newName));
    console.log('Saved', newName);
  } catch(e) {
    console.error('Error on', file, e);
  }
}

async function run() {
  const files = fs.readdirSync(dir).filter(f => f.match(/^(cat|prod|frozen).*\.(png|jpg)$/));
  for (const f of files) {
    await processImage(f);
  }
}
run();

