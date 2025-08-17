const express = require('express');
const app = express();

app.use(express.json());
app.use('/api', (req ,res)=>{
    console.log('hello world');
    res.send('hello world');
})


module.exports = app;