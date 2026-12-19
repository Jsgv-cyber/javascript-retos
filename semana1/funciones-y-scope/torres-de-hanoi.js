
function hanoi(n, origen, destino, auxiliar, alMover) {
    // Caso base
    if (n === 0) {
        return;
    }

    // 1. Mover n - 1 discos al auxiliar
    hanoi(n - 1, origen, auxiliar, destino, alMover);

    // 2. Mover el disco actual al destino
    alMover(n, origen, destino);

    // 3. Mover n - 1 discos del auxiliar al destino
    hanoi(n - 1, auxiliar, destino, origen, alMover);
}

function crearContador() {
    let total = 0;

    return {
        incrementar: function() {
            total++;
        },

        valor: function() {
            return total;
        }
    };
}

// Resolver y contar movimientos
function resolverHanoi(n, imprimir) {
    const contador = crearContador();

    hanoi(n, "A", "C", "B", function(disco, origen, destino) {

        if (imprimir && n <= 10) {
            console.log(`Mover disco ${disco} de ${origen} a ${destino}`);
        }

        contador.incrementar();
    });

    console.log(`Total de movimientos: ${contador.valor()}`);

    console.assert(
        contador.valor() === 2 ** n - 1,
        `Error: cantidad incorrecta de movimientos para n = ${n}`
    );

    return contador.valor();
}

// ===================================
// PRUEBAS DE TORRES DE HANÓI
// ===================================

console.log("========== CASO 1: n = 1 ==========");
resolverHanoi(1, true);

console.log("========== CASO 2: n = 3 ==========");
resolverHanoi(3, true);

console.log("========== CASO 3: n = 0 ==========");
resolverHanoi(0, true);

console.log("========== CASO 4: n = 20 ==========");
resolverHanoi(20, false);

// ===================================
// CASOS PROPIOS
// ===================================

console.log("========== CASO PROPIO: n = 2 ==========");
resolverHanoi(2, true);

console.log("========== CASO PROPIO: n = 4 ==========");
resolverHanoi(4, true);
