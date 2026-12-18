const monto = 187_000;

let restante = monto;

// Billetes de $100.000
let billetes100 = Math.floor(restante / 100_000);
restante %= 100_000;

// Billetes de $50.000
let billetes50 = Math.floor(restante / 50_000);
restante %= 50_000;

// Billetes de $20.000
let billetes20 = Math.floor(restante / 20_000);
restante %= 20_000;

// Billetes de $10.000
let billetes10 = Math.floor(restante / 10_000);
restante %= 10_000;

// Billetes de $5.000
let billetes5 = Math.floor(restante / 5_000);
restante %= 5_000;

// Billetes de $2.000
let billetes2 = Math.floor(restante / 2_000);
restante %= 2_000;

// Billetes de $1.000
let billetes1 = Math.floor(restante / 1_000);
restante %= 1_000;

console.log(`Monto solicitado: $${monto}`);
console.log(`Billetes de $100.000: ${billetes100}`);
console.log(`Billetes de $50.000: ${billetes50}`);
console.log(`Billetes de $20.000: ${billetes20}`);
console.log(`Billetes de $10.000: ${billetes10}`);
console.log(`Billetes de $5.000: ${billetes5}`);
console.log(`Billetes de $2.000: ${billetes2}`);
console.log(`Billetes de $1.000: ${billetes1}`);
console.log(`Restante: $${restante}`);