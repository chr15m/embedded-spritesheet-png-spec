const extract = require('png-chunks-extract');
const encode = require('png-chunks-encode');
const text = require('png-chunk-text');
const fs = require('fs');

const imageBuffer = fs.readFileSync('spritesheet-characters-default.png');
const xmlString = fs.readFileSync('spritesheet-characters-default.xml', 'utf8');

const chunks = extract(imageBuffer);
// Insert the XML as a text chunk right before the IEND chunk
chunks.splice(-1, 0, text.encode('Spritesheet.TextureAtlas.XML', xmlString));

fs.writeFileSync('spritesheet-bundled.png', Buffer.from(encode(chunks)));
console.log('Created spritesheet-bundled.png with embedded XML metadata.');
