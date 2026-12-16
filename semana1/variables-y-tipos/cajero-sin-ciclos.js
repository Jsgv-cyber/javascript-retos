const monto = 187_000;
let restante = monto;

const b100 = Math.floor(restante / 100_000);
restante %= 100_000;

console.log(restante);