import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

// Image URLs and their target filenames
const images = [
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/overview.png-wOZ0vnL9N04vWK2GkbaBdtH5hMGGzc.jpeg',
    name: 'dashboard.png'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ai-receptionist.png-y7zlo9aZ2R0cCWYhDD5NdeWw0TUyGj.jpeg',
    name: 'smart-reactivation.png'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/all-patients.png-QAozDRRV9Muwb6ftZbkfCpNmJg8pYi.jpeg',
    name: 'auto-followups.png'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/appointments.png-MUlLrrYiHaaI1iKr2DBDZIzX6oUNPw.jpeg',
    name: 'analytics.png'
  },
  {
    url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/at-risk.png-j5O1boMNuHNAsmQQh1EKiEWXv9oaLs.jpeg',
    name: 'at-risk.png'
  }
];

// Create output directory
const outputDir = './public/screenshots';
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function cropImage(url, outputName) {
  try {
    // Fetch the image
    const response = await fetch(url);
    const buffer = Buffer.from(await response.arrayBuffer());
    
    // Get image metadata
    const metadata = await sharp(buffer).metadata();
    console.log(`Processing ${outputName}: ${metadata.width}x${metadata.height}`);
    
    // Crop coordinates to remove browser chrome (top ~75px) and taskbar (bottom ~50px)
    // Also crop the left edge slightly to get cleaner UI
    const top = 75;  // Remove browser tabs and URL bar
    const bottom = 50; // Remove Windows taskbar
    const left = 0;
    const right = 0;
    
    const cropWidth = metadata.width - left - right;
    const cropHeight = metadata.height - top - bottom;
    
    await sharp(buffer)
      .extract({ 
        left: left, 
        top: top, 
        width: cropWidth, 
        height: cropHeight 
      })
      .png()
      .toFile(path.join(outputDir, outputName));
    
    console.log(`Saved: ${outputName}`);
  } catch (error) {
    console.error(`Error processing ${outputName}:`, error.message);
  }
}

// Process all images
async function main() {
  console.log('Starting image cropping...');
  
  for (const img of images) {
    await cropImage(img.url, img.name);
  }
  
  console.log('Done!');
}

main();
