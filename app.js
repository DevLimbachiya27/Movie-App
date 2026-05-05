const express = require('express');
const db = require('./config/db');


const port = 5000;

const app = express();

app.set('view engine', 'ejs');

app.use(express.urlencoded());

app.use(express.static('public'));

app.use('/', require('./routes/movieRoutes'));

app.listen(port,(err) => {
    if(err){
        console.log("Error to Start Server......");        
    }
    else{
        console.log(`Server running at http://localhost:${port}`);
    }
});