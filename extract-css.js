const fs = require('fs');
const https = require('https');
const path = require('path');

const html = fs.readFileSync('original.html', 'utf8');

// Extract CSS from data-framer-css attributes
const cssRegex = /data-framer-css="([^"]*)"/g;
const styleRegex = /<style[^>]*>([^<]*)<\/style>/g;

let allCSS = '';

// Get CSS from Framer attributes
let match;
while ((match = cssRegex.exec(html)) !== null) {
    let css = match[1];
    // Unescape quotes
    css = css.replace(/\\"/g, '"').replace(/\\'/g, "'");
    allCSS += css + '\n';
}

// Get inline styles
while ((match = styleRegex.exec(html)) !== null) {
    allCSS += match[1] + '\n';
}

// Get CSS from style tags
const styleBlockRegex = /<style[^>]*data-framer[^>]*>([\s\S]*?)<\/style>/gi;
while ((match = styleBlockRegex.exec(html)) !== null) {
    allCSS += match[1] + '\n';
}

console.log('Extracted CSS length:', allCSS.length, 'bytes');

// Save to file
fs.writeFileSync('src/app/original.css', allCSS);
console.log('CSS saved to src/app/original.css');

// Also extract and download fonts
const fontUrls = [...new Set(allCSS.match(/https:\/\/framerusercontent\.com[^\)]+\.(woff2?|ttf|otf)/g) || [])];
console.log('\nFound', fontUrls.length, 'font files');

// Download fonts
async function downloadFont(url) {
    return new Promise((resolve, reject) => {
        const filename = path.basename(url.split('?')[0]);
        const dest = path.join('public/fonts', filename);
        
        // Create directory if needed
        if (!fs.existsSync('public/fonts')) {
            fs.mkdirSync('public/fonts', { recursive: true });
        }
        
        const file = fs.createWriteStream(dest);
        https.get(url, (response) => {
            if (response.statusCode === 301 || response.statusCode === 302) {
                file.close();
                downloadFont(response.headers.location).then(resolve).catch(reject);
                return;
            }
            response.pipe(file);
            file.on('finish', () => {
                file.close();
                console.log('Downloaded:', filename);
                resolve();
            });
        }).on('error', (err) => {
            fs.unlink(dest, () => {});
            reject(err);
        });
    });
}

async function main() {
    console.log('\nDownloading fonts...');
    for (const url of fontUrls) {
        try {
            await downloadFont(url);
        } catch (err) {
            console.log('Failed:', url, err.message);
        }
    }
    console.log('\nDone!');
}

main().catch(console.error);
