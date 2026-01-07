const fs = require('fs');

// First: Create "welcome.txt" with the content "Hello Node"
fs.writeFile('welcome.txt', 'Hello Node', (err) => {
  if (err) throw err;
  console.log('welcome.txt has been created!');
});

// Second: Read data from "hello.txt" and log it to the console
fs.readFile('hello.txt', 'utf8', (err, data) => {
  if (err) {
    console.log('Make sure hello.txt exists in your folder!');
    throw err;
  }
  console.log('Reading hello.txt content:', data);
});