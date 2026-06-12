const fs = require('fs');

// fs.readFile('file.txt', 'utf8', (err, data)=>{
//     console.log(err, data)
// });

// console.log("Finished reading files");

fs.writeFileSync('file3.txt', 'Cristiano Ronaldo', ()=>{
    console.log("written to the file");
})

 console.log("Writting finished");

let data = fs.readFileSync('file3.txt', 'utf8')
    console.log(data);

console.log("Successfully Read and Written");

fs.writeFile('file2.txt', 'Vaibhav Adsul', ()=>{
    console.log("written to the file");
})

// console.log("Writting finished");

fs.readFile('file2.txt', 'utf8', (err, data)=>{
    console.log(err, data);
});