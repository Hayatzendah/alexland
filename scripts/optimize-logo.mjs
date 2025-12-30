import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { mkdirSync, existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const inputPath = join(__dirname, '../image/alexLogo.jpeg');
const outputDir = join(__dirname, '../public/images');

// Create output directory if it doesn't exist
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}

async function optimizeLogo() {
  console.log('🚀 Starting logo optimization...\n');

  try {
    // Main logo - WebP format (best quality/size ratio)
    console.log('Creating main logo (WebP)...');
    await sharp(inputPath)
      .resize(400, null, { withoutEnlargement: true })
      .webp({ quality: 90 })
      .toFile(join(outputDir, 'logo.webp'));
    console.log('✅ logo.webp created');

    // Main logo - JPEG fallback
    console.log('Creating main logo (JPEG fallback)...');
    await sharp(inputPath)
      .resize(400, null, { withoutEnlargement: true })
      .jpeg({ quality: 85, progressive: true })
      .toFile(join(outputDir, 'logo.jpg'));
    console.log('✅ logo.jpg created');

    // Large logo for hero/header
    console.log('Creating large logo (WebP)...');
    await sharp(inputPath)
      .resize(800, null, { withoutEnlargement: true })
      .webp({ quality: 90 })
      .toFile(join(outputDir, 'logo-large.webp'));
    console.log('✅ logo-large.webp created');

    // Favicons - PNG format (required for browser compatibility)
    const faviconSizes = [64, 128, 256, 512];

    for (const size of faviconSizes) {
      console.log(`Creating favicon ${size}x${size}...`);
      await sharp(inputPath)
        .resize(size, size, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
        .png()
        .toFile(join(outputDir, `favicon-${size}.png`));
      console.log(`✅ favicon-${size}.png created`);
    }

    // OG Image (Open Graph for social sharing) - 1200x630 recommended
    console.log('Creating Open Graph image...');
    await sharp(inputPath)
      .resize(1200, 630, { fit: 'contain', background: { r: 254, g: 253, b: 252, alpha: 1 } })
      .jpeg({ quality: 90, progressive: true })
      .toFile(join(outputDir, 'og-image.jpg'));
    console.log('✅ og-image.jpg created');

    // Create a small ICO file for browser favicon
    console.log('Creating favicon.ico (32x32)...');
    await sharp(inputPath)
      .resize(32, 32, { fit: 'contain' })
      .toFile(join(outputDir, '../favicon.ico'));
    console.log('✅ favicon.ico created');

    console.log('\n🎉 Logo optimization complete!');
    console.log('\n📦 Created files:');
    console.log('  - logo.webp (main logo, WebP format)');
    console.log('  - logo.jpg (main logo, JPEG fallback)');
    console.log('  - logo-large.webp (large logo for headers)');
    console.log('  - favicon-64.png');
    console.log('  - favicon-128.png');
    console.log('  - favicon-256.png');
    console.log('  - favicon-512.png');
    console.log('  - og-image.jpg (social sharing image)');
    console.log('  - favicon.ico (browser favicon)');
    console.log('\n✨ All assets optimized and ready to use!');
  } catch (error) {
    console.error('❌ Error optimizing logo:', error.message);
    process.exit(1);
  }
}

optimizeLogo();
