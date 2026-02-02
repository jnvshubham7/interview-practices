const fs = require('fs');
const path = require('path');
const os = require('os');

console.log("CPU", os.cpus().length);




// const names = [];

// try{
//     const data = fs.readFileSync('example.txt', 'utf8');
//     lines = data.split('\n');
//     names.push(...lines);
// }catch (err) {
//     console.error(err);
// }

// for(const name of names){
//     console.log(name);
// }