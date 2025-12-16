const fs = require('fs');
const path = require('path');

console.log('Running tests...');

// Test 1: Check if index.html exists
const indexPath = path.join(__dirname, 'index.html');
if (fs.existsSync(indexPath)) {
    console.log('PASS: index.html exists');
} else {
    console.error('FAIL: index.html missing');
    process.exit(1);
}

// Test 2: Check if tracking.js exists
const trackingPath = path.join(__dirname, 'tracking.js');
if (fs.existsSync(trackingPath)) {
    console.log('PASS: tracking.js exists');
} else {
    console.error('FAIL: tracking.js missing');
    process.exit(1);
}

// Test 3: Check if index.html links to tracking.js
const indexContent = fs.readFileSync(indexPath, 'utf8');
if (indexContent.includes('src="tracking.js"')) {
    console.log('PASS: index.html links to tracking.js');
} else {
    console.error('FAIL: index.html does not link to tracking.js');
    process.exit(1);
}

console.log('All tests passed!');
process.exit(0);
