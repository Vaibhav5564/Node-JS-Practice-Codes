const eventEmitter = require('events');

class MyEmitter extends eventEmitter{}

const myEmitter = new MyEmitter();
myEmitter.on('waterfull', ()=>{
    console.log("Please turn off the motor");
    setTimeout(()=>{
        console.log("Please turn off the motor, It's gentle remainder");
    }, 3000)
});

console.log("The script is still running");
myEmitter.emit('waterfull');