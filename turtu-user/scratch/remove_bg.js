const Jimp = require('jimp');
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../assets/images/grocery');

async function processImage(file) {
  const imagePath = path.join(dir, file);
  try {
    const image = await Jimp.read(imagePath);
    
    // We will do a flood fill BFS to safely remove ONLY connected background pixels
    const width = image.bitmap.width;
    const height = image.bitmap.height;
    
    // Read the 4 corners. If they are mostly white, we assume it's background.
    const corners = [
      {x: 0, y: 0},
      {x: width - 1, y: 0},
      {x: 0, y: height - 1},
      {x: width - 1, y: height - 1}
    ];
    
    const visited = new Uint8Array(width * height);
    const queue = [];
    
    for (const c of corners) {
      const idx = (c.y * width + c.x) * 4;
      const r = image.bitmap.data[idx];
      const g = image.bitmap.data[idx + 1];
      const b = image.bitmap.data[idx + 2];
      // If corner is white-ish, add to queue
      if (r > 240 && g > 240 && b > 240) {
        queue.push(c.x, c.y);
        visited[c.y * width + c.x] = 1;
      }
    }
    
    if (queue.length === 0) {
      console.log('Skipping', file, '- no white background detected at corners');
      return;
    }
    
    // Linear queue for BFS to avoid recursion limit and array shifting overhead
    let head = 0;
    while (head < queue.length) {
      const x = queue[head++];
      const y = queue[head++];
      
      const idx = (y * width + x) * 4;
      image.bitmap.data[idx + 3] = 0; // set transparent
      
      // Check neighbors
      const neighbors = [
        x + 1, y,
        x - 1, y,
        x, y + 1,
        x, y - 1
      ];
      
      for (let i = 0; i < neighbors.length; i += 2) {
        const nx = neighbors[i];
        const ny = neighbors[i+1];
        if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
          const nVisitedIdx = ny * width + nx;
          if (visited[nVisitedIdx] === 0) {
            const nPixelIdx = nVisitedIdx * 4;
            const r = image.bitmap.data[nPixelIdx];
            const g = image.bitmap.data[nPixelIdx + 1];
            const b = image.bitmap.data[nPixelIdx + 2];
            
            // Tolerance: must be very light
            if (r > 230 && g > 230 && b > 230) {
              visited[nVisitedIdx] = 1;
              queue.push(nx, ny);
            }
          }
        }
      }
    }
    
    // Write the output back as PNG (if it was JPG, it will save as PNG but keep the name, better rename)
    const newPath = imagePath.replace('.jpg', '.png');
    await image.writeAsync(newPath);
    console.log('Successfully processed', file);
    
  } catch (err) {
    console.error('Error processing', file, err);
  }
}

async function main() {
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.png') || f.endsWith('.jpg'));
  for (const f of files) {
    await processImage(f);
  }
}

main();
