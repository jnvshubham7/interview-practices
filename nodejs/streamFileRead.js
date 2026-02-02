const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'example.txt'); // Use path relative to this script

// Create a readable stream
const readStream = fs.createReadStream(filePath);

// Listen for the 'data' event
readStream.on('data', (chunk) => {
  console.log(`Received ${chunk.length} bytes of data.`);
  // Process the chunk of data here
});

// Listen for the 'end' event
readStream.on('end', () => {
  console.log('Finished reading the file.');
});

// Listen for the 'error' event
readStream.on('error', (err) => {
  console.error('An error occurred:', err);
});