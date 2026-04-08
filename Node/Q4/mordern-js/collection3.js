export default function multiply(n1, n2) {
    console.log(`Multiplication - ${n1 * n2}`)
}

export function div(n1, n2) {
    console.log(`Division - ${n1 / n2}`)
}

export function mod(n1, n2) {
    console.log(`Modulus - ${n1 % n2}`)
}

// you can only have one default export per file, but you can have as many named exports as you want.