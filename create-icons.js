#!/usr/bin/env node

/**
 * Simple script to create placeholder icon files
 * Run with: node create-icons.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// SVG icon template
const createSvgIcon = (size) => `
<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#3b82f6;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#2563eb;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${size * 0.2}" fill="url(#grad)"/>
  <g transform="translate(${size * 0.25}, ${size * 0.25})">
    <path d="M ${size * 0.25} ${size * 0.1} L ${size * 0.4} ${size * 0.35} L ${size * 0.25} ${size * 0.5} L ${size * 0.1} ${size * 0.35} Z" 
          fill="white" opacity="0.9"/>
  </g>
</svg>
`;

const iconsDir = path.join(__dirname, 'public', 'icons');

// Create icons directory if it doesn't exist
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// Generate icons for different sizes
const sizes = [16, 32, 48, 128];

sizes.forEach(size => {
  const svg = createSvgIcon(size);
  const filename = `icon${size}.svg`;
  const filepath = path.join(iconsDir, filename);
  
  fs.writeFileSync(filepath, svg);
  console.log(`✓ Created ${filename}`);
});

console.log('\n🎉 All placeholder icons created successfully!');
console.log('Note: For production, replace SVG files with PNG images or convert these SVGs to PNG.');
console.log('You can use online tools like https://cloudconvert.com/svg-to-png\n');
