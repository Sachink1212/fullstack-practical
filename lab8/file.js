let fs =require('fs');
fs.write("demo.txt","welcome to file module",(err)=>{
    if(err){
        console.log("Error creating file");
    }else{
        console.log("demo file created");
    }
});
//fs.writeFile.Sync("syncFile.txt","Welcome to file system module sync file");
//console.log("Sync file created");


// Append data to file --------- Async

fs.appendFile("asyncFIle.txt","\nNew data added",(err) =>{
    if(err){
        console.log("Error appending");
    }
    else{
        console.log("Async data appended");
    }
});

// Append data to file --------- Sync

fs.appendFileSync("syncFile.txt","\nNew data added");
console.log("Sync data append");