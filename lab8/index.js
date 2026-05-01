const http = require('node:http');

const hostname = '127.0.0.1';
const port = 5000;
const server = http.createserver((req, res) =>{
    res.setheader('content-type', 'text/plain');
    if(req.url === "/"){
        res.write("this is my home page");

    }else if (req.url === "about_us"){
        res.write("this is about my us page")
    }else if (req.url === "contact"){
        res.write("this is contact my us page")
    }else{
        res.write("404 page not found")
    }
    res.end();


}
 
