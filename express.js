const express = require('express');
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send("Hello World!!");
});

app.get('/about', (req, res) => {
    res.send("This is about page!!");
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});


// Use express instead of http because express having more functionality and widely used platform

// nodemon package is used to restart server automatically when it crashes
