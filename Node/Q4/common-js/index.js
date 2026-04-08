// ./index.js

const greets = require('./collection1');

const { greetFrench } = require('./collection1');

const math = require('./collection2')

console.log(greets);

greets.greetEnglish('Node.js');

greets.greetSpanish('Node.js');

greetFrench('Node.js');

console.log(math)

math.add(10, 20)

math.subtraction(20, 10)