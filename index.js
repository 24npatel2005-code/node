const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.get('/home', (req, res) => {
  res.send('Welcome to my website! This is the home page.');
});

app.get('/about', (req, res) => {
  res.send(' I was used to be a software engineer but now I am a full stack developer.');
});

app.get('/contact', (req, res) => {
  res.send('location: 123 Main St, City, Country\ncontact: 555-1234');
});

app.get('/services', (req, res) => {
    res.send('add different services');
});

app.get('/products', (req, res) => {
    res.send('add products');
});



app.listen(3000, () => {
  console.log(`Server is running on http://localhost:3000`);
});
