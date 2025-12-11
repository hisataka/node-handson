//import express from 'express'

const express = require('express');
const path = require("path");
const app = express()

app.use(express.urlencoded({extended: false}));

console.log(__dirname);

app.use(express.static(path.join(__dirname, "public")));

/* app.get('/', (req, res) => {
  console.log(req);
  res.send('<h1>トップページ!!</h1>')
})
 */
app.post('/api/v1/quiz', (req, res) => {
  const answer = req.body.answer;

  res.send(answer);
})


app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})
