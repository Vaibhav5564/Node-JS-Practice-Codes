const http = require('http');

const port = process.env.PORT || 3000;

const server = http.createServer((req, res)=>{
    console.log(req);
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html');
    if(req.url == '/'){
        res.statusCode = 200;
        res.end('<h1> Vaibhav here </h1> <p> Hey this is the way to rock the world! </p>');
    }
    else if(req.url == '/about'){
        res.statusCode = 200;
        res.end('<h1> About Vaibhav here </h1> <p> Hey this is the way to rock the world! </p>');
    }
    else{
        res.statusCode = 404;
        res.end('<h1> Page Not Found On Server </h1>');
       
    }
})

server.listen(port, ()=>{

console.log(`Server is listening on port ${port}`);
});