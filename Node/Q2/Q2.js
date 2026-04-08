
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const askQuestion = (question) => {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer);
    });
  });
};

const main = async () => {
  const num1 = parseInt(await askQuestion('Enter first input: '));
  const num2 = parseInt(await askQuestion('Enter second input: '));
  
  
  console.log(`\nFirst input: ${num1}`);
  console.log(`Second input: ${num2}`);

  console.log(`After adding : ${add(num1,num2)}`);
  console.log(`After sub : ${sub(num1,num2)}`);
  console.log(`After mult : ${mult(num1,num2)}`);
  console.log(`After div : ${div(num1,num2)}`);
  

  rl.close();
};

main();

function add(n1, n2){
    return n1+n2;
}

function sub(n1,n2){
    if(n1 > n2){
        return n1-n2;
    } 
    return n2-n1;
}

function mult(n1, n2){
    return n1 * n2;
}

function div(n1,n2){
    return n1/n2;
}