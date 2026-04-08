import * as greets from './collection1.js'

import {add, sub} from './collection2.js'

import mul, { div, mod } from './collection3.js'

console.log(greets)
greets.greetEnglish('Alice');
greets.greetSpanish('Bob');
greets.greetFrench('Charlie');

add(10, 20);
sub(10, 5);

mul(6, 7);
div(10, 2);
mod(10, 3);