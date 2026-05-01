
function readmenu(callback){
    setTimeout(() => {
        console.log("readmenu")
        callback();
    }, 2000);
}

function orderplace(callback){
    setTimeout(() => {
        console.log("place your order")
        
    }, 4000);
}

function topping(callback){
    setTimeout(() => {
        console.log("choose your topping")
        
    }, 3000);
}

function process1(callback){
    setTimeout(() => {
        console.log("orderplaced")
        
    }, 5000);
}

function serve(){
    setTimeout(() => {
        console.log("orderserved")
        
    }, 1000);
}

readmenu(()=>{
    


})