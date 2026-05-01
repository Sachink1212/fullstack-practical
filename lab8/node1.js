const fs = require("fs");
fs.readfile("read.txt", {flag:"r",encoding:"utf8"},(err, data)=>{
    if(err) throw err;
    console.log(data);
});



fs.writefile("write.txt","hello world", {flag: "w"}, ()=>{
    console.log("file written");
});



fs.writefile("log.txt","log entryy\n", {flag:"a"},()=>{
    console.log("log appended");
});