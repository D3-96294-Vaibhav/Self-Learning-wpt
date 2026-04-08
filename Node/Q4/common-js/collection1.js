// ./collection1.js

function greetEnglish(name) {
    console.log(`Hello, ${name}!`);
}

function greetSpanish(name) {
    console.log(`Hola, ${name}!`);
}

function greetFrench(name) {
    console.log(`Bonjour, ${name}!`);
}

module.exports = {
    greetEnglish,
    greetSpanish,
    greetFrench: greetFrench
}