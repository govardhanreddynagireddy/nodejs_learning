const math=require('./math');

const addition=math.add(5,10);
const subtraction=math.sub(10,5);
const multiplication=math.mul(5,10);
console.log(`Addition: ${addition}`);
console.log(`Subtraction: ${subtraction}`);
console.log(`Multiplication: ${multiplication}`);

const os=require('os');
console.log(os.hostname())
console.log(os.freemem())


const fs=require('fs')

fs.writeFile('test.txt','Hello collge!',()=>{
    console.log("succesffully inserted")
})